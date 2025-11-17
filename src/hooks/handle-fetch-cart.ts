import {
	calculateDiscount,
	getEffectivePrice,
	processProduct,
} from "@/lib/cart-utils";
import { fetchCartItems } from "@/services/client/service-cart-client";
import { useCoupon } from "@/store/coupon-store";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

const useFetchCart = () => {
	const { isPixSelected, DiscountAmount, pixDiscountPercentage } = useCoupon();
	const session = useSession();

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
			const { data } = session;
			const fetchedProducts = await fetchCartItems({
				// biome-ignore lint/style/noNonNullAssertion: <explanation>
				customerId: data?.user.CustomerId!,
				// biome-ignore lint/style/noNonNullAssertion: <explanation>
				token: data?.user.Token!,
			});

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
		enabled: session.status === "authenticated",
		staleTime: 0,
		refetchOnWindowFocus: true,
		refetchOnMount: true,
		retry: 2,
	});
};

const useCartData = () => {
	const { data, isLoading } = useFetchCart();

	return {
		products: data?.products ?? [],
		orderId: data?.orderId ?? null,
		subtotal: data?.value?.subtotal ?? 0,
		total: data?.value?.total ?? 0,
		isLoading,
	};
};

export { useFetchCart, useCartData };
