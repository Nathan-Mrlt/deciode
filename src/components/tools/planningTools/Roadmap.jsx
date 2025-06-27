import * as React from "react";

import { CheckIcon, ChevronDownIcon, Hourglass, Ellipsis } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Title } from "@/components/tools/Title";
import { EditBar } from "@/components/tools/EditBar";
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

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";
import { useAutoSave } from "@/hooks/useAutoSave";
import { generateId, formatDate } from "@/utils";

import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";

function NewItemDialog({ onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [openDatePicker, setOpenDatePicker] = React.useState(false);

  const [title, setTitle] = React.useState("");
  const [date, setDate] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [status, setStatus] = React.useState("toDo");

  const resetForm = () => {
    setTitle("");
    setDate("");
    setDescription("");
    setStatus("toDo");
  };

  const handleSave = () => {
    onSave({ date, title, description, status });
    handleOpenChange(false);
  };

  const handleOpenChange = (open) => {
    if (!open) {
      resetForm();
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary">Ajouter une action</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Ajouter une action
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
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Annuler
              </Button>
            </DialogFooter>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

function ItemEditionDialog({ itemData, onSave }) {
  const [open, setOpen] = React.useState(false);
  const [openDatePicker, setOpenDatePicker] = React.useState(false);

  const [title, setTitle] = React.useState(itemData.title);
  const [date, setDate] = React.useState(itemData.date);
  const [description, setDescription] = React.useState(itemData.description);
  const [status, setStatus] = React.useState(itemData.status);

  const handleSave = () => {
    const newContent = { ...itemData, date, title, description, status };
    onSave(itemData.id, newContent);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
              <Button variant="outline" onClick={() => setOpen(false)}>
                Annuler
              </Button>
            </DialogFooter>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

function ConditionalTimelineIndicator({ status }) {
  switch (status) {
    case "pending":
      return (
        <TimelineIndicator className="bg-[#777764] border-none timeline-item:text-primary-foreground flex size-6 items-center justify-center timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7">
          <Hourglass className="text-white" size={16} />
        </TimelineIndicator>
      );
    case "done":
      return (
        <TimelineIndicator className="bg-[#4f4747] border-none timeline-item:text-primary-foreground flex size-6 items-center justify-center timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7">
          <CheckIcon className="text-white" size={16} />
        </TimelineIndicator>
      );
    default:
      return (
        <TimelineIndicator className="group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground flex size-6 items-center justify-center group-data-completed/timeline-item:border-none group-data-[orientation=vertical]/timeline:-left-7"></TimelineIndicator>
      );
  }
}

export default function Roadmap({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [toolData, setToolData] = React.useState([]);
  const [toolTitle, setToolTitle] = React.useState(null);
  const [dataLoaded, setDataLoaded] = React.useState(false);

  React.useEffect(() => {
    getDeliverableItem(deliverableId, id).then((deliverableItem) => {
      const { title, data } = deliverableItem;
      setToolData(
        data.map((element) => {
          return { ...element, date: new Date(element.date) };
        })
      );
      setToolTitle(title);
      setDataLoaded(true);
    });
  }, []);

  const handleAddElement = (itemData) => {
    const toolDataCopy = [...toolData];
    const newElementId = generateId();
    toolDataCopy.push({
      id: newElementId,
      ...itemData,
    });
    setToolData(toolDataCopy.sort((a, b) => a.date - b.date));
  };

  const handleUpdateElement = (elementId, newContent) => {
    const toolDataCopy = [...toolData];

    const index = toolDataCopy.findIndex((element) => element.id === elementId);

    toolDataCopy[index] = newContent;

    setToolData(toolDataCopy.sort((a, b) => a.date - b.date));
  };

  const handleDeleteElement = (elementId) => {
    const toolDataFiltered = toolData.filter(
      (element) => element.id !== elementId
    );
    setToolData(toolDataFiltered);
  };

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  const save = async () => {
    await updateDeliverableItem(deliverableId, id, toolData);
  };

  useAutoSave(save, toolData, dataLoaded);

  return (
    <div className="w-full mt-6">
      {editMode && (
        <EditBar
          deliverableItemId={id}
          isFirst={isFirst}
          isLast={isLast}
          onMoveDown={onMoveDown}
          onMoveUp={onMoveUp}
          onDelete={onDelete}
        />
      )}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        <Timeline defaultValue={0}>
          {toolData.map((item) => (
            <TimelineItem
              key={item.id}
              step={item.id}
              className="group-data-[orientation=vertical]/timeline:ms-10"
            >
              <TimelineHeader>
                <TimelineSeparator className="group-data-[orientation=vertical]/timeline:-left-7 group-data-[orientation=vertical]/timeline:h-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=vertical]/timeline:translate-y-6.5" />
                <div className="flex flex-row justify-between">
                  <TimelineDate>{formatDate(item.date)}</TimelineDate>
                  {editMode && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-6">
                          <Ellipsis />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <ItemEditionDialog
                          itemData={item}
                          onSave={handleUpdateElement}
                        />
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => handleDeleteElement(item.id)}
                        >
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>

                <TimelineTitle>{item.title}</TimelineTitle>
                <ConditionalTimelineIndicator status={item.status} />
              </TimelineHeader>
              <TimelineContent>{item.description}</TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        {editMode && <NewItemDialog onSave={handleAddElement} />}
      </div>
    </div>
  );
}
