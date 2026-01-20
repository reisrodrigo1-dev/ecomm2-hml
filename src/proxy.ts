import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { PROTECTED_ROUTES, REDIRECT_ROUTES } from "@/routes";
import { getRedirect } from "@/services/service-redirect";

export default auth(async (req) => {
	const isLoggedIn = !!req.auth;
	const { nextUrl } = req;
	const requestHeaders = new Headers(req.headers);

	requestHeaders.set("x-pathname", req.nextUrl.pathname);

	const redirects = await getRedirect();

	const redirectLocal = REDIRECT_ROUTES.find(
		(r) => nextUrl.pathname === r.FromUrl,
	);

	if (!redirects.ok)
		console.error("[Middleware] Erro ao buscar redirects:", redirects.message);

	const redirect = redirects.ok
		? redirects.data?.find((r) => nextUrl.pathname === r.FromUrl)
		: null;

	const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);

	if (redirect) return NextResponse.redirect(new URL(redirect.ToUrl, nextUrl));

	if (redirectLocal)
		return NextResponse.redirect(new URL(redirectLocal.ToUrl, nextUrl));

	if (isPrivateRoute && !isLoggedIn)
		return NextResponse.redirect(new URL("/", nextUrl));

	return NextResponse.next({ request: { headers: requestHeaders } });
});

export const config = {
	matcher: [
		// Skip Next.js internals and all static files, unless found in search params
		"/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
		// Always run for API routes
		"/(api|trpc)(.*)",
	],
};
