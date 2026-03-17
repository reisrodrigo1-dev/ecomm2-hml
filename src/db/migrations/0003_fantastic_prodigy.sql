DO $$ BEGIN
  CREATE TYPE "public"."page_type" AS ENUM('HOME', 'OAB_1_FASE', 'OAB_2_FASE', 'POS', 'CONCURSOS', 'ADV_DO_FUTURO', 'LIVRARIA', 'COURSE', 'BLACK', 'EVENT');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "page" (
  "id" serial PRIMARY KEY NOT NULL,
  "type" "page_type" NOT NULL,
  "url" varchar NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp NOT NULL,
  "banner_id" varchar,
  "disabled" boolean DEFAULT false
);
--> statement-breakpoint
ALTER TABLE "calendar" ADD COLUMN "page_id" integer NOT NULL;
--> statement-breakpoint
ALTER TABLE "calendar" ADD CONSTRAINT "calendar_page_id_page_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;