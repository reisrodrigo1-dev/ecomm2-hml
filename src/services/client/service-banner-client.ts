import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { useQuery } from "@tanstack/react-query";

const useBanner = (id: BannerId) =>
	useQuery<Banner[]>({
		queryKey: ["get-banners"],
		queryFn: async () => {
			const res = await getBanners(id);

			if (!res.ok) throw new Error(res.message);

			return res.data;
		},
	});

export { useBanner };
