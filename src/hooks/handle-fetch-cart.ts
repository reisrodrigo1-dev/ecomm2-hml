import { processProduct } from "@/lib/cart-utils";
import { fetchCartItems } from "@/services/service-cart";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

interface ResponseFetch {
	products: Product[];
	orderId: number | null;
}

const useFetchCart = () => {
	const session = useSession();

	return useQuery<ResponseFetch>({
		queryKey: ["cart"],
		queryFn: async () => {
			const fetchedProducts = await fetchCartItems();

			if (!fetchedProducts.ok) {
				toast.error(fetchedProducts.message);
				return { orderId: null, products: [] };
			}

			if (!fetchedProducts?.data?.Products?.length) {
				return { orderId: null, products: [] };
			}

			const processedProducts = fetchedProducts.data.Products.map((item) =>
				processProduct({ ...item, qty: 1 }),
			);

			return {
				orderId: fetchedProducts.data.OrderId,
				products: processedProducts ?? [],
			};
		},
		enabled: session.status === "authenticated",
		staleTime: 1000 * 60 * 1, // 2 minutos
		refetchOnWindowFocus: true,
		refetchOnMount: true,
		retry: 2,
	});
};

export { useFetchCart };
