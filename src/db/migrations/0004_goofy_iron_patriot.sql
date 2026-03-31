ALTER TABLE "page" ALTER COLUMN "type" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."page_type";--> statement-breakpoint
CREATE TYPE "public"."page_type" AS ENUM('OAB_1_FASE', 'OAB_2_FASE', 'HOME', 'POS', 'CONCURSOS', 'ADV_DO_FUTURO', 'LIVRARIA', 'COURSE', 'BLACK', 'EVENT');--> statement-breakpoint
ALTER TABLE "page" ALTER COLUMN "type" SET DATA TYPE "public"."page_type" USING "type"::"public"."page_type";--> statement-breakpoint
ALTER TABLE "event" ADD COLUMN "expired" boolean DEFAULT false;