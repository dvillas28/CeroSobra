CREATE TABLE "already_have" (
	"week_id" uuid NOT NULL,
	"product_code" text NOT NULL,
	CONSTRAINT "already_have_week_id_product_code_pk" PRIMARY KEY("week_id","product_code")
);
--> statement-breakpoint
CREATE TABLE "household" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_user_id" text NOT NULL,
	"max_repeats" integer DEFAULT 2 NOT NULL,
	"body_data_consent_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "household_owner_user_id_unique" UNIQUE("owner_user_id")
);
--> statement-breakpoint
CREATE TABLE "person" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"household_id" uuid NOT NULL,
	"alias" text NOT NULL,
	"age_band" text NOT NULL,
	"appetite" text NOT NULL,
	"portion_factor" numeric(3, 2) NOT NULL,
	"factor_source" text NOT NULL,
	"restrictions" text[] DEFAULT '{}'::text[] NOT NULL,
	"excluded_codes" text[] DEFAULT '{}'::text[] NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "person_body_data" (
	"person_id" uuid PRIMARY KEY NOT NULL,
	"weight_kg" numeric(5, 1) NOT NULL,
	"height_cm" numeric(5, 1) NOT NULL,
	"age" integer NOT NULL,
	"sex" text NOT NULL,
	"activity" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchase" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"week_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"items" jsonb NOT NULL,
	"url" text NOT NULL,
	"meal_ids" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recipe" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"household_id" uuid NOT NULL,
	"name" text NOT NULL,
	"normalized_name" text NOT NULL,
	"minutes" integer NOT NULL,
	"ingredients" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "recipe_household_name_unique" UNIQUE("household_id","normalized_name")
);
--> statement-breakpoint
CREATE TABLE "routine_attendance" (
	"person_id" uuid NOT NULL,
	"weekday" smallint NOT NULL,
	"meal" text NOT NULL,
	CONSTRAINT "routine_attendance_person_id_weekday_meal_pk" PRIMARY KEY("person_id","weekday","meal")
);
--> statement-breakpoint
CREATE TABLE "routine_slot" (
	"household_id" uuid NOT NULL,
	"weekday" smallint NOT NULL,
	"meal" text NOT NULL,
	"cook_time" text NOT NULL,
	CONSTRAINT "routine_slot_household_id_weekday_meal_pk" PRIMARY KEY("household_id","weekday","meal")
);
--> statement-breakpoint
CREATE TABLE "share_link" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"household_id" uuid NOT NULL,
	"token" text NOT NULL,
	"label" text NOT NULL,
	"can_mark_ate_out" boolean DEFAULT false NOT NULL,
	"can_mark_have" boolean DEFAULT false NOT NULL,
	"can_change_dish" boolean DEFAULT false NOT NULL,
	"can_build_cart" boolean DEFAULT false NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "share_link_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "week" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"household_id" uuid NOT NULL,
	"start_date" date NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"version" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "week_meal" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"week_id" uuid NOT NULL,
	"date" date NOT NULL,
	"meal" text NOT NULL,
	"cook_time" text NOT NULL,
	"guests" integer DEFAULT 0 NOT NULL,
	"recipe_id" uuid,
	"state" text DEFAULT 'planned' NOT NULL,
	"carried_from_meal_id" uuid,
	"build_error" text,
	CONSTRAINT "week_meal_slot_unique" UNIQUE("week_id","date","meal")
);
--> statement-breakpoint
CREATE TABLE "week_meal_attendee" (
	"week_meal_id" uuid NOT NULL,
	"person_id" uuid NOT NULL,
	"ate_out" boolean DEFAULT false NOT NULL,
	CONSTRAINT "week_meal_attendee_week_meal_id_person_id_pk" PRIMARY KEY("week_meal_id","person_id")
);
--> statement-breakpoint
ALTER TABLE "already_have" ADD CONSTRAINT "already_have_week_id_week_id_fk" FOREIGN KEY ("week_id") REFERENCES "public"."week"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "person" ADD CONSTRAINT "person_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "person_body_data" ADD CONSTRAINT "person_body_data_person_id_person_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase" ADD CONSTRAINT "purchase_week_id_week_id_fk" FOREIGN KEY ("week_id") REFERENCES "public"."week"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe" ADD CONSTRAINT "recipe_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routine_attendance" ADD CONSTRAINT "routine_attendance_person_id_person_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routine_slot" ADD CONSTRAINT "routine_slot_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "share_link" ADD CONSTRAINT "share_link_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week" ADD CONSTRAINT "week_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week_meal" ADD CONSTRAINT "week_meal_week_id_week_id_fk" FOREIGN KEY ("week_id") REFERENCES "public"."week"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week_meal" ADD CONSTRAINT "week_meal_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week_meal" ADD CONSTRAINT "week_meal_carried_from_meal_id_week_meal_id_fk" FOREIGN KEY ("carried_from_meal_id") REFERENCES "public"."week_meal"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week_meal_attendee" ADD CONSTRAINT "week_meal_attendee_week_meal_id_week_meal_id_fk" FOREIGN KEY ("week_meal_id") REFERENCES "public"."week_meal"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "week_meal_attendee" ADD CONSTRAINT "week_meal_attendee_person_id_person_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "week_one_active_per_household" ON "week" USING btree ("household_id") WHERE "week"."status" = 'active';