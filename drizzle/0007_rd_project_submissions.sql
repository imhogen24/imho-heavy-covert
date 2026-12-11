CREATE TABLE "rd_project_submissions" (
	"rd_project_id" text PRIMARY KEY NOT NULL,
	"client_org_name" text NOT NULL,
	"client_contact_title" text NOT NULL,
	"client_email" text NOT NULL,
	"client_phone" text NOT NULL,
	"project_site_location" text NOT NULL,
	"project_title" text NOT NULL,
	"project_objective" text NOT NULL,
	"budget_range" text,
	"target_timeline" text,
	"entry_starting_point" text,
	"related_service_ids" jsonb NOT NULL,
	"workflow_sequence_mode" text,
	"service_details" jsonb NOT NULL,
	"flags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"project_attachments" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"terms_accepted_at" timestamp with time zone NOT NULL,
	"request_id" text NOT NULL,
	"submission_key" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"admin_notified_at" timestamp with time zone,
	"confirmation_sent_at" timestamp with time zone,
	"notify_attempts" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "rd_project_submissions_request_id_unique" UNIQUE("request_id"),
	CONSTRAINT "rd_project_submissions_submission_key_unique" UNIQUE("submission_key")
);
--> statement-breakpoint
CREATE INDEX "rd_project_submissions_client_email_idx" ON "rd_project_submissions" USING btree ("client_email");--> statement-breakpoint
CREATE INDEX "rd_project_submissions_created_at_idx" ON "rd_project_submissions" USING btree ("created_at");