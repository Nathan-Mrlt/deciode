import * as React from "react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { ArrowUpDown, Pen } from "lucide-react";

export function NewEdgeDialog({ edgeParams, isOpen, onSave, onClose }) {
  const [label, setLabel] = React.useState("");
  const [description, setDescription] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const edge = {
      ...edgeParams,
      label,
      description,
    };
    onSave(edge);
    handleChangeOpen();
  };

  const handleChangeOpen = () => {
    setLabel("");
    setDescription("");

    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleChangeOpen}>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Ajouter une relation
          </DialogTitle>
          <form
            className="overflow-y-auto"
            type="submit"
            onSubmit={handleSubmit}
          >
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-2 items-center">
                  <p>{edgeParams.sourceName}</p>
                  <div className="flex gap-2">
                    <ArrowUpDown />
                    <p className="text-sm">{label}</p>
                  </div>
                  <p>{edgeParams.targetName}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="label">Label</Label>
                  <Input
                    id="label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>
            </DialogDescription>
            <DialogFooter className="px-6 pb-6 sm:justify-end">
              <Button type="submit">Valider</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleChangeOpen()}
              >
                Annuler
              </Button>
            </DialogFooter>
          </form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export function EdgeEditionDialog({ relation, onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const [label, setLabel] = React.useState(relation.label);
  const [description, setDescription] = React.useState(relation.description);

  const handleOpenChange = (open) => {
    if (!open) {
      setLabel(relation.label);
      setDescription(relation.description);
    }
    setIsOpen(open);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...relation,
      label,
      description,
    });
    handleOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="icon" className="size-7">
          <Pen />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Modifier une relation
          </DialogTitle>
          <form
            className="overflow-y-auto"
            type="submit"
            onSubmit={handleSubmit}
          >
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-2 items-center">
                  <p>{relation.sourceName}</p>
                  <div className="flex gap-2">
                    <ArrowUpDown />
                    <p className="text-sm">{label}</p>
                  </div>
                  <p>{relation.targetName}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="label">Label</Label>
                  <Input
                    id="label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>
            </DialogDescription>
            <DialogFooter className="px-6 pb-6 sm:justify-end">
              <Button type="submit">Valider</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
              >
                Annuler
              </Button>
            </DialogFooter>
          </form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
