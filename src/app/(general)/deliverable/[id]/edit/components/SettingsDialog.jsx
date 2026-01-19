import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { AlertCircleIcon, ImageUpIcon, XIcon, Settings } from "lucide-react";

import { useFileUpload } from "@/hooks/use-file-upload";
import { useThumbnail } from "../useThumbnail";

export function SettingsDialog({ deliverableId }) {
  const [thumbnail, { onChangeThumbnail, onDeleteThumbnail }] =
    useThumbnail(deliverableId);
  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024; // 5MB default

  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
    },
  ] = useFileUpload({
    accept: "image/*",
    maxSize,
  });

  //const [hasChanges, setHasChanges] = React.useState(false);

  // si files.length > 0 on upload et on met à jour la vignette dans le parent
  React.useEffect(() => {
    if (files.length > 0) {
      const { id, file } = files[0];
      const formData = new FormData();
      formData.append("thumbnail", file);

      onChangeThumbnail(formData);
    }
  }, [files]);

  const previewUrl = thumbnail?.url || null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Paramètres du livrable
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-4">
                  <p className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                    Image du livrable
                  </p>
                  <div className="relative">
                    {/* Drop area */}
                    <div
                      role="button"
                      onClick={openFileDialog}
                      onDragEnter={handleDragEnter}
                      onDragLeave={handleDragLeave}
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      data-dragging={isDragging || undefined}
                      className="border-input hover:bg-accent/50 data-[dragging=true]:bg-accent/50 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:border-none has-[input:focus]:ring-[3px]"
                    >
                      <input
                        {...getInputProps()}
                        className="sr-only"
                        aria-label="Upload file"
                      />
                      {previewUrl ? (
                        <div className="absolute inset-0">
                          <img
                            src={previewUrl}
                            alt={files[0]?.file?.name || "Uploaded image"}
                            className="size-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
                          <div
                            className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border"
                            aria-hidden="true"
                          >
                            <ImageUpIcon className="size-4 opacity-60" />
                          </div>
                          <p className="mb-1.5 text-sm font-medium">
                            Glissez votre image ou cliquez pour parcourir vos
                            documents
                          </p>
                          <p className="text-muted-foreground text-xs">
                            Taille maximale : {maxSizeMB}MB
                          </p>
                        </div>
                      )}
                    </div>
                    {previewUrl && (
                      <div className="absolute top-4 right-4">
                        <button
                          type="button"
                          className="focus-visible:border-ring focus-visible:ring-ring/50 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] outline-none hover:bg-black/80 focus-visible:ring-[3px]"
                          //onClick={() => removeFile(files[0]?.id)}
                          onClick={onDeleteThumbnail}
                          aria-label="Remove image"
                        >
                          <XIcon className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.length > 0 && (
                    <div
                      className="text-destructive flex items-center gap-1 text-xs"
                      role="alert"
                    >
                      <AlertCircleIcon className="size-3 shrink-0" />
                      <span>{errors[0]}</span>
                    </div>
                  )}
                </div>
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
