ALTER TABLE "calendar" DROP CONSTRAINT "calendar_page_id_unique";--> statement-breakpoint
ALTER TABLE "calendar" DROP CONSTRAINT "calendar_event_calendar_name_unique";--> statement-breakpoint
ALTER TABLE "calendar" ADD COLUMN "calendar_name" varchar NOT NULL;--> statement-breakpoint
ALTER TABLE "event" ADD COLUMN "order" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "calendar" DROP COLUMN "event_calendar_name";--> statement-breakpoint
ALTER TABLE "calendar" ADD CONSTRAINT "calendar_calendar_name_unique" UNIQUE("calendar_name");