import { useQuery } from "@tanstack/react-query";
import { getOrderDetail } from "@/services/service-orders";

const useOrderDetails = () =>
	useQuery({
		queryKey: ["orders-list"],
		queryFn: async () => {
			const { data, message, ok } = await getOrderDetail();

			if (!ok) throw new Error(message);

			return data;
		},
	});

export { useOrderDetails };
