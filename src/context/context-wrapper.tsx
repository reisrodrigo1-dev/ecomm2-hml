"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import NextTopLoader from "nextjs-toploader";
import { type ReactNode, useMemo } from "react";
import { Toaster } from "sonner";
import { AddressModal } from "@/components/address/address-modal";
import { LoginModal } from "@/components/auth/login/login-modal";
import { RegisterModal } from "@/components/auth/register/register-modal";
import { ProductTree } from "@/components/product/tree/product-tree";
import { ExitIntentModal } from "@/components/special/exit-intent-modal";

const ContextWrapper = ({ children }: { children: ReactNode }) => {
	const queryClient = useMemo(() => new QueryClient(), []);

	return (
		<SessionProvider>
			<QueryClientProvider client={queryClient}>
				<NextTopLoader
					showSpinner={false}
					color="#D24159"
				/>
				{children}
				<LoginModal />
				<ProductTree />
				<AddressModal />
				<RegisterModal />
				<ExitIntentModal />
				<Toaster richColors />
			</QueryClientProvider>
		</SessionProvider>
	);
};

export { ContextWrapper };
