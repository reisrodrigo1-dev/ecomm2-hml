import z from "zod";

const adminFormValidation = z.object({
	pageType: z.number().min(1).max(99),
});

type AdminFormValidation = z.infer<typeof adminFormValidation>;

export { adminFormValidation, type AdminFormValidation };
