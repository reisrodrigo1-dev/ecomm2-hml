import {
	calculateDiscount,
	getEffectivePrice,
	processProduct,
} from "@/lib/cart-utils";
import { fetchCartItems } from "@/services/service-cart";
import { useCoupon } from "@/store/coupon-store";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

const useFetchCart = () => {
	const { isPixSelected, DiscountAmount, pixDiscountPercentage } = useCoupon();

	const defaultErrorData: ResponseQueryCart = {
		orderId: null,
		products: [],
		value: {
			total: 0,
			subtotal: 0,
		},
	};

	const getValue = (products: CartProduct[]) => {
		const selectedProducts = products?.filter((item) => !item.Selected);

		const newSubtotal = selectedProducts?.reduce((total, product) => {
			const effectivePrice = getEffectivePrice({ ...product, qty: 1 });
			return total + effectivePrice;
		}, 0);

		const discount = calculateDiscount({
			subtotal: newSubtotal,
			isPixSelected,
			discountAmount: DiscountAmount,
			pixDiscountPercentage,
		});

		return {
			subtotal: newSubtotal,
			total: Math.max(0, newSubtotal - discount),
		};
	};

	return useQuery<ResponseQueryCart>({
		queryKey: ["cart"],
		queryFn: async () => {
			const fetchedProducts = await fetchCartItems();

			if (!fetchedProducts.ok) {
				toast.error(fetchedProducts.message);
				return defaultErrorData;
			}

			if (!fetchedProducts?.data?.Products?.length) {
				return defaultErrorData;
			}

			const processedProducts = fetchedProducts.data.Products.map((item) =>
				processProduct({ ...item, qty: 1 }),
			);

			return {
				orderId: fetchedProducts.data.OrderId,
				products: processedProducts ?? [],
				value: getValue(processedProducts),
			};
		},
		select: (data) => {
			const selectedProducts =
				data.products?.filter((item) => !item.Selected) ?? [];

			const newSubtotal = selectedProducts.reduce((total, product) => {
				const effectivePrice = getEffectivePrice({ ...product, qty: 1 });
				return total + effectivePrice;
			}, 0);

			const discount = calculateDiscount({
				subtotal: newSubtotal,
				isPixSelected,
				discountAmount: DiscountAmount,
				pixDiscountPercentage,
			});

			return {
				...data,
				value: {
					subtotal: newSubtotal,
					total: Math.max(0, newSubtotal - discount),
				},
			};
		},

		staleTime: 1000 * 60 * 60, // 1 Hora ou 60 min
		refetchOnWindowFocus: true,
		refetchOnMount: true,
		retry: 2,
	});
};

export { useFetchCart };
