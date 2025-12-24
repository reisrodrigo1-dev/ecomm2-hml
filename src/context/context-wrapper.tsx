"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import { type ReactNode, useMemo } from "react";
import { Toaster } from "sonner";
import { AddressModal } from "@/components/address/address-modal";
import { LoginModal } from "@/components/auth/login/login-modal";
import { RegisterModal } from "@/components/auth/register/register-modal";
import { ProductTree } from "@/components/product/tree/product-tree";
import { useFetchCart } from "@/hooks/handle-fetch-cart";

const ContextWrapper = ({ children }: { children: ReactNode }) => {
	const queryClient = useMemo(() => new QueryClient(), []);

	return (
		<ThemeProvider
			attribute={"class"}
			defaultTheme="white"
			// enableSystem
		>
			<SessionProvider>
				<QueryClientProvider client={queryClient}>
					<CartSync />
					<NextTopLoader
						showSpinner={false}
						color="#D24159"
					/>
					{children}
					<LoginModal />
					<ProductTree />
					<AddressModal />
					<RegisterModal />
					<Toaster richColors />
				</QueryClientProvider>
			</SessionProvider>
		</ThemeProvider>
	);
};

const CartSync = () => {
	useFetchCart();
	return null;
};

export { ContextWrapper };
