import * as React from "react";

import { Plus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";
import { tools } from "@/data/tools";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function NewToolDialog({ onValidate }) {
  const [toolGroup, setToolGroup] = React.useState("analysisTools");
  const [category, setCategory] = React.useState("Marketing");
  const [itemSelected, setItemSelected] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const categoryIndex = tools[toolGroup].findIndex(
    (element) => element.name === category
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent className="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
        <DialogTitle className="sr-only">Ajouter un élément</DialogTitle>
        <DialogDescription className="sr-only">
          Choisissez l'élément que vous souhaitez ajouter.
        </DialogDescription>
        <SidebarProvider className="items-start">
          <Sidebar collapsible="none" className="hidden md:flex">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Outils d'analyse</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {tools.analysisTools.map((item) => (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton
                          isActive={item.name === category}
                          onClick={() => {
                            item.name !== category && setItemSelected("");
                            setToolGroup("analysisTools");
                            setCategory(item.name);
                          }}
                        >
                          <item.icon />
                          <span>{item.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Autre</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {tools.other.map((item) => (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton
                          isActive={item.name === category}
                          onClick={() => {
                            setToolGroup("other");
                            setCategory(item.name);
                          }}
                        >
                          <item.icon />
                          <span>{item.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex h-[480px] flex-1 flex-col overflow-hidden">
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
              <div className="flex items-center gap-2 px-4">
                <p>{category}</p>
              </div>
            </header>
            <RadioGroup
              onValueChange={(value) => setItemSelected(value)}
              value={itemSelected}
              className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0"
            >
              {tools[toolGroup][categoryIndex].items.map((item) => (
                <div
                  key={item.itemType}
                  className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none"
                >
                  <RadioGroupItem
                    value={item.itemType}
                    id={item.itemType}
                    aria-describedby={item.label}
                    className="order-1 after:absolute after:inset-0"
                  />
                  <div className="grid grow gap-2">
                    <Label htmlFor={`${item.itemType}-description`}>
                      {item.label}
                    </Label>
                    <p
                      id={`${item.itemType}-description`}
                      className="text-muted-foreground text-xs"
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </RadioGroup>
            <div className="px-4 pt-4">
              <Button
                className="w-full"
                disabled={itemSelected === ""}
                onClick={async () => {
                  if (open && itemSelected !== "")
                    await onValidate(itemSelected);
                  setOpen(false);
                }}
              >
                Valider
              </Button>
            </div>
          </main>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}
