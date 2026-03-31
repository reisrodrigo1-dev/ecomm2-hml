"use server";
import { api } from "@/lib/api";

const couponService = async ({
	couponName,
	orderId,
}: {
	orderId: number;
	couponName: string;
}) => {
	const encodedCoupon = encodeURIComponent(couponName.trim());

	return await api.get<Coupon["checkoutDetails"]>(
		`/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${encodedCoupon}`,
		{ auth: "session", cacheable: "no-cache", revalidate: false },
	);
};

export { couponService };
