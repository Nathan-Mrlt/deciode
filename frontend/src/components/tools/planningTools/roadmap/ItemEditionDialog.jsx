import * as React from "react";

import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

import { formatDate } from "@/utils";

export function ItemEditionDialog({ itemData, onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [openDatePicker, setOpenDatePicker] = React.useState(false);

  const [title, setTitle] = React.useState(itemData.title);
  const [date, setDate] = React.useState(itemData.date);
  const [description, setDescription] = React.useState(itemData.description);
  const [status, setStatus] = React.useState(itemData.status);

  const resetForm = () => {
    setTitle(itemData.title);
    setDate(itemData.date);
    setDescription(itemData.description);
    setStatus(itemData.status);
  };

  const handleChangeOpen = (open) => {
    if (!open) {
      resetForm();
    }
    setIsOpen(open);
  };

  const handleSave = () => {
    const newContent = { ...itemData, date, title, description, status };
    onSave(itemData.id, newContent);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleChangeOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Modifier
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Modifier une action
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-3">
                  <Label htmlFor="title">Titre</Label>
                  <Input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="title">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="date" className="px-1">
                    Date d'écheance
                  </Label>
                  <Popover
                    open={openDatePicker}
                    onOpenChange={setOpenDatePicker}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        id="date"
                        className="w-48 justify-between font-normal"
                      >
                        {date ? formatDate(date) : "Sélectionnez une date"}
                        <ChevronDownIcon />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto overflow-hidden p-0"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={date}
                        captionLayout="dropdown"
                        onSelect={(date) => {
                          setDate(date);
                          setOpenDatePicker(false);
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="status">Etat</Label>
                  <Select
                    id="status"
                    value={status}
                    onValueChange={(value) => setStatus(value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toDo">Non commencé</SelectItem>
                      <SelectItem value="pending">En cours</SelectItem>
                      <SelectItem value="done">Terminé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </DialogDescription>
            <DialogFooter className="px-6 pb-6 sm:justify-end">
              <Button onClick={handleSave}>Enregister</Button>
              <Button variant="outline" onClick={() => handleChangeOpen(false)}>
                Annuler
              </Button>
            </DialogFooter>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
