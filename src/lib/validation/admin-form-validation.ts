import z from "zod";

const MAX_FILE_SIZE = 5_000_000;
const ACCEPTED_IMAGE_TYPES = [
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp",
];

const adminCreatePageValidation = z.object({
	pageType: z.number().min(1).max(99),
});

type AdminCreatePageValidation = z.infer<typeof adminCreatePageValidation>;

const adminEditBannerStripe = z.object({
	url: z.url().min(1),
	campaignName: z.string().min(1),
	image: z.file().mime(ACCEPTED_IMAGE_TYPES).max(MAX_FILE_SIZE),
});

type AdminEditBannerStripe = z.infer<typeof adminEditBannerStripe>;

export {
	type AdminCreatePageValidation,
	type AdminEditBannerStripe,
	adminCreatePageValidation,
	adminEditBannerStripe,
};
