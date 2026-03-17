CREATE TYPE "public"."page_type" AS ENUM('HOME', 'OAB_1_FASE', 'OAB_2_FASE', 'POS', 'CONCURSOS', 'ADV_DO_FUTURO', 'LIVRARIA', 'COURSE', 'BLACK', 'EVENT');--> statement-breakpoint
CREATE TABLE "page" (
	"id" serial PRIMARY KEY NOT NULL,
	"type" "page_type" NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"disabled" boolean DEFAULT false
);
--> statement-breakpoint
ALTER TABLE "calendar" ADD COLUMN "page_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "calendar" ADD CONSTRAINT "calendar_page_id_unique" UNIQUE("page_id");