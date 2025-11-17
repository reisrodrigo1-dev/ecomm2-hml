"use server";
import { api } from "@/lib/api";

const couponService = async ({
	coupon,
	orderId,
}: {
	orderId: number;
	coupon: string;
}) => {
	const encodedCoupon = encodeURIComponent(coupon.trim());

	return await api.get<Coupon["checkoutDetails"]>(
		`/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${encodedCoupon}`,
		{ auth: "session", cacheable: "no-cache", revalidate: false },
	);
};

export { couponService };
