import { z } from "zod";

/**
 * An uploaded file as the dropzones record it: `<UploadThing URL>,<file name>`.
 * Only UploadThing-hosted URLs are accepted, so a submission can't smuggle
 * arbitrary links into the admin emails and the database.
 */
const UPLOADED_FILE =
  /^https:\/\/(utfs\.io|[a-z0-9]+\.ufs\.sh)\/f\/[^,\s]+(,.+)?$/;

// The `fileAttachment` route allows 5 images and 5 PDFs per upload.
export const UploadedFilesSchema = z
  .array(
    z
      .string()
      .max(500, { error: "File attachment URL is too long" })
      .regex(UPLOADED_FILE, { error: "Invalid file attachment" }),
  )
  .max(10, { error: "You can attach at most 10 files" })
  .default([]);

/**
 * F-47 file types for the `projectAttachment` route. CAD formats have no MIME
 * type browsers agree on, so uploads are checked by extension.
 */
export const PROJECT_FILE_EXTENSIONS = [
  "pdf",
  "png",
  "jpg",
  "jpeg",
  "step",
  "stp",
  "iges",
  "igs",
  "dwg",
  "dxf",
  "docx",
  "xlsx",
] as const;

export const PROJECT_FILE_MAX_BYTES = 50 * 1024 * 1024;

export const PROJECT_FILE_MAX_COUNT = 5;

export const isAllowedProjectFile = (name: string) => {
  const dot = name.lastIndexOf(".");

  // No dot, or only a leading one (".pdf"), means there is no extension.
  if (dot <= 0) return false;

  const extension = name.slice(dot + 1).toLowerCase();

  return PROJECT_FILE_EXTENSIONS.some((allowed) => allowed === extension);
};

/**
 * Splits a stored `<url>,<file name>` at the first comma only, so a file name
 * that contains commas survives intact.
 */
export const splitAttachment = (file: string) => {
  const comma = file.indexOf(",");

  return comma === -1
    ? { url: file, name: file }
    : { url: file.slice(0, comma), name: file.slice(comma + 1) };
};

// The `projectAttachment` route allows 5 files of the F-47 types.
export const ProjectFilesSchema = z
  .array(
    z
      .string()
      .max(500, { error: "File attachment URL is too long" })
      .regex(UPLOADED_FILE, { error: "Invalid file attachment" }),
  )
  .max(PROJECT_FILE_MAX_COUNT, {
    error: `You can attach at most ${PROJECT_FILE_MAX_COUNT} files`,
  })
  .default([]);
