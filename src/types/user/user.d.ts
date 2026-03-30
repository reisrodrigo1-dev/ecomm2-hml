interface User {
	StudentId?: number;
	LastOrderId?: number;
	Name?: string | null;
	Token?: string | null;
	CustomerId?: string | null;
	Email?: string | null;
	StudentAddress: null;
	Role: UserRole;
}
