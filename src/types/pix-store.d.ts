interface PaymentStore {
	isPixModalOpen: boolean;
	isCreditCardModalOpen: boolean;
	handleModalOpen: () => void;
	setPixInfo: (data: CheckoutResponse) => void;
	resetPixInfo: () => void;
	creditCardInfo?: {
		OrderId: number;
		
	};
	pixInfo?: {
		OrderId: CheckoutResponse["OrderId"];
		PaymentLink: CheckoutResponse["PaymentLink"];
		QrCodeImage: CheckoutResponse["QrCodeImage"];
		ExpiresDate: CheckoutResponse["ExpiresDate"];
	};
}
