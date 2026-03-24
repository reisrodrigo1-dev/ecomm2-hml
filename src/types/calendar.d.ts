interface Calendar {
	id: number;
	calendarId: number;
	createdAt?: Date;
	updatedAt?: Date;
	content: string;
	days: string;
	month: string;
	important?: boolean | null;
	expired?: boolean | null;
	redirectUrl?: string | null;
	redirectContent?: string | null;
	createdBy?: string;
}
