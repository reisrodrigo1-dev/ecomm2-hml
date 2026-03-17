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
			day: z.string().nonempty(),
			month: z.enum(MONTHS),
			content: z.string().nonempty(),
			link: z.string().optional(),
		}),
	),
});

type CalendarSchemaType = z.infer<typeof calendarSchema>;

export { type CalendarSchemaType, calendarSchema };
