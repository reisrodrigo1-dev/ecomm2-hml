type Month =
	| "Jan"
	| "Fev"
	| "Mar"
	| "Abr"
	| "Mai"
	| "Jun"
	| "Jul"
	| "Ago"
	| "Set"
	| "Out"
	| "Nov"
	| "Dez";

interface Calendar {
	id: number;
	calendarId: number;
	createdAt?: Date;
	updatedAt?: Date;
	content: string;
	days: string;
	month: Month;
	important?: boolean | null;
	expired?: boolean | null;
	redirectUrl?: string | null;
	redirectContent?: string | null;
	createdBy?: string;
	order?: number;
}
