import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

import {
  isAllowedProjectFile,
  PROJECT_FILE_MAX_BYTES,
  PROJECT_FILE_MAX_COUNT,
} from "@/lib/schemas/uploads/z";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  fileAttachment: f({
    image: {
      maxFileSize: "16MB",
      maxFileCount: 5,
    },
    pdf: {
      maxFileSize: "16MB",
      maxFileCount: 5,
    },
  }).onUploadComplete(async ({ file }) => {
    console.log("file url", file.url);

    // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
    return {
      fileUrl: file.url,
    };
  }),

  // Unified engineering project intake (/start-project).
  projectAttachment: f({
    blob: {
      maxFileSize: "64MB",
      maxFileCount: PROJECT_FILE_MAX_COUNT,
    },
  })
    .middleware(({ files }) => {
      for (const file of files) {
        if (!isAllowedProjectFile(file.name)) {
          throw new UploadThingError(
            `${file.name}: allowed types are PDF, PNG, JPG, STEP, IGES, DWG, DXF, DOCX and XLSX`,
          );
        }

        // The route's size cap must be a power of two (64MB); the form
        // promises 50MB, so that's enforced here.
        if (file.size > PROJECT_FILE_MAX_BYTES) {
          throw new UploadThingError(`${file.name} is larger than 50MB`);
        }
      }

      return {};
    })
    .onUploadComplete(async ({ file }) => ({ fileUrl: file.ufsUrl })),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
