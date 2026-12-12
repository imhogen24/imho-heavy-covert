"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useSubmission } from "@/hooks/use-submission";
import {
  CLIENT_FIELDS,
  FILE_LINKS_FIELD,
  PROJECT_FIELDS,
  S04_PACKAGE_FROM_S02,
  SEQUENCE_FIELD,
  SERVICE_IDS,
  SERVICE_ORDER,
  S07_REDESIGN_YES,
  SERVICES,
  type ServiceId,
} from "@/lib/schemas/rd-project/fields";
import {
  RdProjectSchema,
  type RdProjectFormData,
  type RdProjectFormInput,
} from "@/lib/schemas/rd-project/z";
import {
  isAllowedProjectFile,
  PROJECT_FILE_MAX_BYTES,
  PROJECT_FILE_MAX_COUNT,
  splitAttachment,
} from "@/lib/schemas/uploads/z";
import { UploadDropzone } from "@/lib/uploadthing";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BriefcaseBusiness,
  EyeIcon,
  FileIcon,
  FolderOpen,
  GitBranch,
  Handshake,
  ListChecks,
  LoaderCircle,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { FormSection, SectionChild } from "../../wrapper";
import { Agreement } from "../shared/agreement";
import { StepGrid, SuccessBadge } from "../shared/success";
import { CatalogField, type RdProjectPath } from "./field";
import { RdProjectPreview } from "./preview";

/**
 * RD & BP content sheet, section 11: what happens after the form is sent,
 * with the timings Daniel confirmed on 11 Dec 2026.
 */
const nextSteps = [
  "Project Review: Our Lead Engineers triage your request and map it to our RDBI Scope of Work framework within 3 business days.",
  "Technical Discovery: You receive a discovery meeting invite with suggested dates and times, for a focused 45–60 minute meeting to lock in specifications and scope boundaries.",
];

const S04_PACKAGE_PATH =
  "serviceDetails.S04.s04_product_pkg_status" satisfies RdProjectPath;

const S07_REDESIGN_PATH =
  "serviceDetails.S07.s07_redesign_flag" satisfies RdProjectPath;

/** Every service's answers start empty, so ticking one shows blank fields. */
// SAFETY: built by mapping over SERVICE_IDS and each service's catalogue
// fields, which is exactly the shape the schema's serviceDetails accepts.
const emptyServiceDetails = () =>
  Object.fromEntries(
    SERVICE_IDS.map((id) => [
      id,
      Object.fromEntries(
        SERVICES[id].fields.map((field) => [
          field.key,
          field.kind === "checkboxes" ? [] : "",
        ]),
      ),
    ]),
  ) as RdProjectFormInput["serviceDetails"];

const hasBoth = (services: readonly ServiceId[]) =>
  services.includes("S02") && services.includes("S04");

export const RdProjectForm = ({
  initialServices = [],
}: {
  /** Services pre-ticked from the page's `?service=` link. */
  initialServices?: ServiceId[];
}) => {
  const serviceDetails = emptyServiceDetails();

  if (hasBoth(initialServices) && serviceDetails.S04) {
    serviceDetails.S04.s04_product_pkg_status = S04_PACKAGE_FROM_S02;
  }

  const form = useForm<RdProjectFormInput, any, RdProjectFormData>({
    resolver: zodResolver(RdProjectSchema),
    defaultValues: {
      clientOrgName: "",
      clientContactTitle: "",
      clientEmail: "",
      clientPhone: "",
      projectSiteLocation: "",
      projectTitle: "",
      projectObjective: "",
      budgetRange: "",
      targetTimeline: "",
      relatedServiceIds: initialServices,
      workflowSequenceMode: "",
      serviceDetails,
      projectAttachments: [],
      projectFileLinks: "",
      termsAccepted: false,
    },
  });

  const services = useWatch({
    control: form.control,
    name: "relatedServiceIds",
  });

  const redesign = useWatch({ control: form.control, name: S07_REDESIGN_PATH });

  // Whether S02 is ticked because of F-43, so a "No" can untick it again.
  // An S02 the client ticked themselves is never touched.
  const s02FromRedesign = useRef(false);

  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submit = useSubmission("rd-project");

  /**
   * Sets F-11 and keeps F-28 in step: with S02 and S04 both picked, the S04
   * package is the one S02 will produce; dropping S02 clears that answer.
   */
  const setServices = (next: ServiceId[]) => {
    const before = form.getValues("relatedServiceIds");
    const packageStatus = form.getValues(S04_PACKAGE_PATH);

    form.setValue("relatedServiceIds", next, {
      shouldDirty: true,
      shouldValidate: form.formState.isSubmitted,
    });

    if (hasBoth(next) && !hasBoth(before)) {
      form.setValue(S04_PACKAGE_PATH, S04_PACKAGE_FROM_S02, {
        shouldDirty: true,
      });
    } else if (
      !next.includes("S02") &&
      packageStatus === S04_PACKAGE_FROM_S02
    ) {
      form.setValue(S04_PACKAGE_PATH, "", { shouldDirty: true });
    }
  };

  const toggleService = (id: ServiceId, checked: boolean) => {
    const current = form.getValues("relatedServiceIds");

    if (!checked && id === "S02") s02FromRedesign.current = false;

    setServices(
      checked
        ? [...current.filter((service) => service !== id), id]
        : current.filter((service) => service !== id),
    );
  };

  const redesignNeeded =
    services.includes("S07") && redesign === S07_REDESIGN_YES;

  // F-43: a redesign is scoped under S02, so "Yes" ticks it and "No" (or
  // dropping S07) unticks it again if this is what ticked it.
  useEffect(() => {
    const current = form.getValues("relatedServiceIds");

    if (redesignNeeded && !current.includes("S02")) {
      s02FromRedesign.current = true;
      setServices([...current, "S02"]);
      toast.info("S02 – Product Design & Development added for the redesign");
    } else if (!redesignNeeded && s02FromRedesign.current) {
      s02FromRedesign.current = false;
      setServices(current.filter((service) => service !== "S02"));
    }
    // Runs only when redesignNeeded flips; setServices reads the latest
    // form values itself.
  }, [redesignNeeded]);

  async function onSubmit(values: RdProjectFormData) {
    setPending(true);

    try {
      const result = await submit(values);

      if (!result.ok) {
        toast.error(result.error || "Something went wrong! Please try again.");

        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="p-5 md:p-10 lg:p-20 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-10 text-center py-10">
          <div className="flex flex-col items-center gap-5">
            <SuccessBadge />
            <div className="flex flex-col items-center gap-4">
              <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                Project Request Received
              </h2>
              <p className="max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
                We&apos;ve emailed you a confirmation with your request ID. Your
                request now goes to our Lead Engineers.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 w-full">
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              What Happens Next
            </h3>
            <StepGrid items={nextSteps} />
          </div>
        </div>
      </div>
    );
  }

  const picked = SERVICE_IDS.filter((id) => services.includes(id));

  return (
    <div className="p-5 md:p-10 max-w-4xl mx-auto">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 md:space-y-20"
        >
          {/* LAYER 1 — SHARED CLIENT & PROJECT CORE */}
          <FormSection label="Client Information" icon={User}>
            <SectionChild>
              {(
                [
                  "clientOrgName",
                  "clientContactTitle",
                  "clientEmail",
                  "clientPhone",
                ] as const
              ).map((name) => (
                <CatalogField
                  key={name}
                  control={form.control}
                  name={name}
                  field={CLIENT_FIELDS[name]}
                />
              ))}
            </SectionChild>
            <SectionChild className="md:grid-cols-1">
              <CatalogField
                control={form.control}
                name="projectSiteLocation"
                field={CLIENT_FIELDS.projectSiteLocation}
              />
            </SectionChild>
          </FormSection>

          <FormSection label="Project Overview" icon={BriefcaseBusiness}>
            <SectionChild className="md:grid-cols-1">
              <CatalogField
                control={form.control}
                name="projectTitle"
                field={PROJECT_FIELDS.projectTitle}
              />
              <CatalogField
                control={form.control}
                name="projectObjective"
                field={PROJECT_FIELDS.projectObjective}
              />
            </SectionChild>
            <SectionChild>
              <CatalogField
                control={form.control}
                name="budgetRange"
                field={PROJECT_FIELDS.budgetRange}
              />
              <CatalogField
                control={form.control}
                name="targetTimeline"
                field={PROJECT_FIELDS.targetTimeline}
              />
            </SectionChild>
          </FormSection>

          {/* LAYER 2 — DYNAMIC SERVICE SELECTOR */}
          <FormSection label="Service Identification" icon={ListChecks}>
            <p className="text-sm text-muted-foreground">
              Not sure which service fits?{" "}
              <Link
                href="/research-and-development-and-business-improvement#find-your-service"
                className="underline underline-offset-4 hover:text-foreground"
                target="_blank"
              >
                See what each service covers
              </Link>
              .
            </p>

            <FormField
              control={form.control}
              name="relatedServiceIds"
              render={() => (
                <FormItem className="flex flex-col gap-1">
                  <FormLabel>Select Required IMHOGEN Services</FormLabel>
                  <FormDescription>
                    Select one service or combine multiple services for an
                    end-to-end workflow
                  </FormDescription>
                  <div className="grid gap-3 pt-2">
                    {SERVICE_ORDER.map((id) => (
                      <label
                        key={id}
                        className="flex items-start gap-3 rounded-[0.5rem] border muted-border p-4 text-sm leading-snug cursor-pointer has-[button[data-state=checked]]:bg-accent"
                      >
                        <FormControl>
                          <Checkbox
                            className="mt-0.5"
                            checked={services.includes(id)}
                            onCheckedChange={(checked) =>
                              toggleService(id, checked === true)
                            }
                          />
                        </FormControl>
                        <span className="flex flex-col gap-1">
                          {SERVICES[id].flagship && (
                            <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                              {SERVICES[id].flagship}
                            </span>
                          )}
                          <span className="font-medium">
                            {id} – {SERVICES[id].name}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </FormSection>

          {picked.length > 1 && (
            <FormSection label="Multi-Service Workflow" icon={GitBranch}>
              <CatalogField
                control={form.control}
                name="workflowSequenceMode"
                field={SEQUENCE_FIELD}
              />
            </FormSection>
          )}

          {/* LAYER 3 — CONDITIONAL SERVICE MODULES */}
          {picked.map((id) => (
            <FormSection
              key={id}
              label={SERVICES[id].moduleHeading}
              icon={Settings}
            >
              <SectionChild className="md:grid-cols-1">
                {SERVICES[id].fields.map((field) => (
                  <CatalogField
                    key={field.key}
                    control={form.control}
                    name={`serviceDetails.${id}.${field.key}`}
                    field={field}
                  />
                ))}
              </SectionChild>
            </FormSection>
          ))}

          {/* LAYER 4 — SHARED ATTACHMENTS, TERMS & SUBMISSION */}
          <FormSection label="File Attachments" icon={FolderOpen}>
            <FormField
              control={form.control}
              name="projectAttachments"
              render={({ field }) => {
                const files = field.value ?? [];

                return (
                  <FormItem>
                    <FormLabel>Upload Supporting Files (Optional)</FormLabel>
                    <FormDescription>
                      Upload briefs, sketches, photos, legacy drawings, or
                      operational logs once for all selected services
                    </FormDescription>
                    <FormControl>
                      <div>
                        <div className="relative border border-dashed muted-border rounded-[0.5rem]">
                          <UploadDropzone
                            className="ut-button:bg-accent ut-button:text-accent-foreground border-none"
                            config={{ mode: "auto" }}
                            endpoint="projectAttachment"
                            content={{
                              allowedContent:
                                "PDF, PNG, JPG, STEP, IGES, DWG, DXF, DOCX, XLSX · up to 50MB each, 5 files",
                            }}
                            onBeforeUploadBegin={(incoming) => {
                              const room =
                                PROJECT_FILE_MAX_COUNT - files.length;

                              const accepted = incoming.filter(
                                (file) =>
                                  isAllowedProjectFile(file.name) &&
                                  file.size <= PROJECT_FILE_MAX_BYTES,
                              );

                              if (accepted.length < incoming.length) {
                                toast.error(
                                  "Some files were skipped: only PDF, PNG, JPG, STEP, IGES, DWG, DXF, DOCX and XLSX up to 50MB are accepted.",
                                );
                              }

                              if (accepted.length > room) {
                                toast.error(
                                  `You can attach at most ${PROJECT_FILE_MAX_COUNT} files.`,
                                );
                              }

                              return accepted.slice(0, Math.max(room, 0));
                            }}
                            onClientUploadComplete={(res) => {
                              const uploaded = res.map(
                                (file) =>
                                  `${file.serverData.fileUrl},${file.name}`,
                              );

                              field.onChange([...files, ...uploaded]);
                              toast.success(
                                `${res.length} file${res.length > 1 ? "s" : ""} uploaded`,
                              );
                            }}
                            onUploadError={(error) => {
                              toast.error(
                                error.message ||
                                  "Something went wrong, check your internet connection or consider reducing the file size",
                              );
                            }}
                          />
                        </div>

                        {files.length > 0 && (
                          <div className="flex flex-col mt-4 gap-2">
                            {files.map((file, index) => {
                              const { url, name } = splitAttachment(file);

                              return (
                                <div
                                  key={file}
                                  className="w-full p-2 bg-accent flex flex-wrap justify-between rounded-[0.5em] gap-2 items-center"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <FileIcon className="w-4 h-4 flex-shrink-0" />
                                    <span className="truncate max-w-[150px] sm:max-w-[200px] md:max-w-[250px] overflow-hidden whitespace-nowrap">
                                      {name}
                                    </span>
                                  </div>

                                  <div className="flex gap-2 items-center">
                                    <Link
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <span className="sr-only">
                                        Open {name}
                                      </span>
                                      <EyeIcon className="w-4 h-4 hover:stroke-muted-foreground transition duration-200 ease-in-out" />
                                    </Link>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        field.onChange(
                                          files.filter((_, i) => i !== index),
                                        )
                                      }
                                    >
                                      <span className="sr-only">
                                        Remove {name}
                                      </span>
                                      <Trash2 className="w-4 h-4 hover:stroke-destructive transition duration-200 ease-in-out" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <CatalogField
              control={form.control}
              name="projectFileLinks"
              field={FILE_LINKS_FIELD}
            />
          </FormSection>

          <FormSection
            label="Notice, Disclaimer & Terms of Agreement"
            icon={Handshake}
          >
            <Agreement />
            <FormField
              control={form.control}
              name="termsAccepted"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="my-auto"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I agree to the terms and conditions of this agreement
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
          </FormSection>

          <div className="w-full md:w-fit flex flex-col md:flex-row gap-4 justify-start items-start">
            <Button
              className="w-full min-w-[150px] mx-auto md:mx-0"
              variant="primary"
              size="standard"
              disabled={pending}
              type="submit"
            >
              {pending ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <>Submit Project Request</>
              )}
            </Button>
            <RdProjectPreview control={form.control} />
          </div>
        </form>
      </Form>
    </div>
  );
};

export default RdProjectForm;
