CREATE TYPE "public"."user_role" AS ENUM('ADMIN', 'USER', 'TI', 'MKT', 'PDG');--> statement-breakpoint
CREATE TABLE "calendar" (
	"id" serial PRIMARY KEY NOT NULL,
	"event_calendar_name" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"disabled" boolean DEFAULT false,
	CONSTRAINT "calendar_event_calendar_name_unique" UNIQUE("event_calendar_name")
);
--> statement-breakpoint
CREATE TABLE "event" (
	"id" serial PRIMARY KEY NOT NULL,
	"calendar_id" integer NOT NULL,
	"content" varchar NOT NULL,
	"days" varchar NOT NULL,
	"month" varchar NOT NULL,
	"important" boolean DEFAULT false,
	"redirect_url" varchar,
	"redirect_content" varchar,
	"created_by" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" serial PRIMARY KEY NOT NULL,
	"customer_id" varchar NOT NULL,
	"email" text NOT NULL,
	"user_role" "user_role" DEFAULT 'USER',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	CONSTRAINT "user_customer_id_unique" UNIQUE("customer_id"),
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "event" ADD CONSTRAINT "event_calendar_id_calendar_id_fk" FOREIGN KEY ("calendar_id") REFERENCES "public"."calendar"("id") ON DELETE cascade ON UPDATE no action;