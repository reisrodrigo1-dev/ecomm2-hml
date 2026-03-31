import z from "zod";

export const MONTHS = [
	"Jan",
	"Fev",
	"Mar",
	"Abr",
	"Mai",
	"Jun",
	"Jul",
	"Ago",
	"Set",
	"Out",
	"Nov",
	"Dez",
] as const;

const calendarSchema = z.object({
	calendarName: z.string().nonempty(),
	events: z.array(
		z.object({
			id: z.number().optional(),
			content: z.string().nonempty(),
			days: z.string().nonempty(),
			expired: z.boolean().default(false).nullish(),
			important: z.boolean().default(false).nullish(),
			link: z.string().optional(),
			month: z.enum(MONTHS),
			order: z.number().optional(),
		}),
	),
});

type CalendarSchemaType = z.infer<typeof calendarSchema>;

export { type CalendarSchemaType, calendarSchema };
