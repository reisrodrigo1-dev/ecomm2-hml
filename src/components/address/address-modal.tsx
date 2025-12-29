"use client";

import { AddressForm } from "@/components/address/address-form";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useModal } from "@/store/modal-store";

const AddressModal = () => {
	const { isAddressModalOpen, handleAddressModalOpen } = useModal();
	return (
		<Dialog
			open={isAddressModalOpen}
			onOpenChange={handleAddressModalOpen}
		>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Adicione um novo endereço</DialogTitle>
					<DialogDescription>
						Escolha um endereço de cobrança para o cartão ou boleto.
					</DialogDescription>
				</DialogHeader>

				<AddressForm />
			</DialogContent>
		</Dialog>
	);
};

export { AddressModal };
