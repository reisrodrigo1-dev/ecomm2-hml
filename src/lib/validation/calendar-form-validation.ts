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
];

const calendarSchema = z.object({
	calendarName: z.string().nonempty(),
	events: z.array(
		z.object({
			days: z.string().nonempty(),
			month: z.enum(MONTHS),
			content: z.string().nonempty(),
			link: z.string().optional(),
			important: z.boolean().default(false).nullish(),
			expired: z.boolean().default(false).nullish(),
		}),
	),
});

type CalendarSchemaType = z.infer<typeof calendarSchema>;

export { type CalendarSchemaType, calendarSchema };
