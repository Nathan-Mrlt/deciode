import * as React from "react";
import Image from "next/image";

import { Title } from "../Title";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import {
  AlertCircleIcon,
  ImageUpIcon,
  XIcon,
  Settings,
  Image as LucideImage,
  ChevronDown,
  ChevronUp,
  Trash2,
} from "lucide-react";

import {
  getDeliverableItem,
  updatePicture,
  deletePicture,
  renameDeliverableItem,
  updateIsTitleDisplayed,
} from "@/services";

import { useFileUpload } from "@/hooks/use-file-upload";

function PictureSettingsDialog({
  picture,
  isTitleDisplayed,
  onUpdatePicture,
  onUpdateTitleDisplayed,
  onDeletePicture,
}) {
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

  // si files.length > 0 on upload et on met à jour la vignette dans le parent
  React.useEffect(() => {
    if (files.length > 0) {
      const { id, file } = files[0];
      const formData = new FormData();
      formData.append("picture", file);

      onUpdatePicture(formData);
    }
  }, [files]);

  const previewUrl = picture?.url || null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="icon">
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Modifier l'image
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-4">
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
                          onClick={onDeletePicture}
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
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isTitleDisplayed"
                      checked={isTitleDisplayed || false}
                      onCheckedChange={() => onUpdateTitleDisplayed()}
                    />
                    <Label htmlFor="isTitleDisplayed">
                      Afficher un titre au-dessus de l'image
                    </Label>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default function Picture({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [toolData, setToolData] = React.useState(null);
  const [toolTitle, setToolTitle] = React.useState(null);

  React.useEffect(() => {
    getDeliverableItem(deliverableId, id).then((deliverableItem) => {
      const { title, data } = deliverableItem;
      setToolData(data);
      setToolTitle(title);
    });
  }, []);

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  const handleUpdatePicture = (formData) => {
    updatePicture(deliverableId, id, formData).then((picture) =>
      setToolData({ ...toolData, picture })
    );
  };

  const handleUpdateTitleDisplayed = () => {
    updateIsTitleDisplayed(deliverableId, id).then(() =>
      setToolData({ ...toolData, isTitleDisplayed: !toolData.isTitleDisplayed })
    );
  };

  const handleDeletePicture = () => {
    deletePicture(deliverableId, id).then(() =>
      setToolData({ ...toolData, picture: null })
    );
  };

  const editBar = (
    <div className="flex flex-row justify-end items-center gap-2 mb-2">
      <Button
        variant="secondary"
        disabled={isFirst}
        size="icon"
        onClick={() => onMoveDown(id)}
      >
        <ChevronUp />
      </Button>
      <Button
        variant="secondary"
        disabled={isLast}
        size="icon"
        onClick={() => onMoveUp(id)}
      >
        <ChevronDown />
      </Button>
      <PictureSettingsDialog
        picture={toolData?.picture}
        isTitleDisplayed={toolData?.isTitleDisplayed}
        onUpdatePicture={handleUpdatePicture}
        onUpdateTitleDisplayed={handleUpdateTitleDisplayed}
        onDeletePicture={handleDeletePicture}
      />
      <Button
        variant="secondary"
        size="icon"
        onClick={() => {
          onDelete(id);
        }}
      >
        <Trash2 />
      </Button>
    </div>
  );

  const titleSection = editMode ? (
    <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
  ) : (
    <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
      {toolTitle}
    </h2>
  );

  return (
    <div className="w-full mt-6">
      {editMode && editBar}
      <div className="flex flex-col gap-4">
        {toolData?.isTitleDisplayed && titleSection}
        {toolData?.picture ? (
          <Image
            src={toolData.url}
            width={toolData.width}
            height={toolData.height}
            alt="image d'illustration"
            className="w-full h-auto object-cover"
          />
        ) : (
          <div className="w-full h-[300px] bg-neutral-200 rounded-sm flex justify-center items-center">
            <LucideImage
              size={80}
              strokeWidth={1.3}
              className="text-neutral-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}
