interface CheckoutResponse {
	OrderId: number;
	PaymentLink?: string | null;
	QrCodeImage?: string | null;
	ExpiresDate?: string | null;
}
