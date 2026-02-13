import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
	PROTECTED_ROUTES,
	PROTECTED_ROUTES_ADMIN,
	REDIRECT_ROUTES,
} from "@/routes";
import { getUserAdmin } from "@/services/service-admin";
import { getRedirect } from "@/services/service-redirect";

export default auth(async (req) => {
	const isLoggedIn = !!req.auth;
	const { nextUrl } = req;

	const requestHeaders = new Headers(req.headers);
	requestHeaders.set("x-pathname", nextUrl.pathname);

	const [redirects, redirectLocal] = await Promise.all([
		getRedirect(),
		Promise.resolve(
			REDIRECT_ROUTES.find((r) => nextUrl.pathname === r.FromUrl),
		),
	]);

	const redirect = redirects.find((r) => nextUrl.pathname === r.FromUrl);

	const isAdminRoute = PROTECTED_ROUTES_ADMIN.includes(nextUrl.pathname);
	const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);

	if (redirect) return NextResponse.redirect(new URL(redirect.ToUrl, nextUrl));

	if (redirectLocal)
		return NextResponse.redirect(new URL(redirectLocal.ToUrl, nextUrl));

	if (isPrivateRoute && !isLoggedIn)
		return NextResponse.redirect(new URL("/", nextUrl));

	if (isAdminRoute) {
		if (!isLoggedIn) return NextResponse.redirect(new URL("/", nextUrl));

		const user = await getUserAdmin();

		if (!user.ok || user.data?.role !== "ADMIN") {
			return NextResponse.redirect(new URL("/", nextUrl));
		}
	}

	return NextResponse.next({ request: { headers: requestHeaders } });
});

export const config = {
	matcher: [
		"/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
		"/(api|trpc)(.*)",
	],
};
