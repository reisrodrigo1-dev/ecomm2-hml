CREATE TABLE "stripe" (
	"id" serial PRIMARY KEY NOT NULL,
	"url" varchar NOT NULL,
	"image_url" varchar NOT NULL,
	"campaign_name" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"disable" boolean DEFAULT false
);
