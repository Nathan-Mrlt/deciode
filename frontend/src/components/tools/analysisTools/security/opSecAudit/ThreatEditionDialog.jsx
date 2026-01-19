import * as React from "react";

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

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Button } from "@/components/ui/button";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

export function ThreatEditionDialog({ threatData, onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const [vulnerability, setVulnerability] = React.useState(
    threatData.vulnerability
  );
  const [threats, setThreats] = React.useState(threatData.threats);
  const [countermeasures, setCountermeasures] = React.useState(
    threatData.countermeasures
  );
  const [severity, setSeverity] = React.useState(threatData.severity);
  const [probability, setProbability] = React.useState(threatData.probability);

  const resetForm = () => {
    setVulnerability(threatData.vulnerability);
    setThreats(threatData.threats);
    setCountermeasures(threatData.countermeasures);
    setSeverity(threatData.severity);
    setProbability(threatData.probability);
  };

  const handleSave = () => {
    const newContent = {
      ...threatData,
      vulnerability,
      threats,
      countermeasures,
      severity,
      probability,
    };
    onSave(threatData.id, newContent);
    setIsOpen(false);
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
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Modifier
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Ajouter une menace
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="flex flex-col gap-6 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-3">
                  <Label htmlFor="vulnerability">Vulnérabilité</Label>
                  <Textarea
                    id="vulnerability"
                    value={vulnerability}
                    onChange={(e) => setVulnerability(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="threats">Menaces</Label>
                  <Textarea
                    id="threats"
                    value={threats}
                    onChange={(e) => setThreats(e.target.value)}
                  />
                </div>
                <div className="flex flex-row justify-evenly">
                  <div className="flex flex-col gap-3 items-center">
                    <Label htmlFor="severity">Gravité</Label>
                    <Select
                      id="severity"
                      value={severity}
                      onValueChange={(value) => setSeverity(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="w-full">
                        <SelectItem value="catastrophic">
                          Catastrophique
                        </SelectItem>
                        <SelectItem value="serious">Grave</SelectItem>
                        <SelectItem value="major">Majeur</SelectItem>
                        <SelectItem value="minor">Mineur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-3 items-center">
                    <Label htmlFor="probability">Probabilité</Label>
                    <Select
                      id="probability"
                      value={probability}
                      onValueChange={(value) => setProbability(value)}
                      className="w-full"
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="veryLikely">
                          Très probable
                        </SelectItem>
                        <SelectItem value="likely">Probable</SelectItem>
                        <SelectItem value="unlikely">Peu probable</SelectItem>
                        <SelectItem value="veryUnlikely">Improbable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="countermeasures">Contre-mesures</Label>
                  <Textarea
                    id="countermeasures"
                    value={countermeasures}
                    onChange={(e) => setCountermeasures(e.target.value)}
                  />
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
