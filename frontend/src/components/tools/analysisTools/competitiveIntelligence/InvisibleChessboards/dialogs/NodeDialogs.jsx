import * as React from "react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import { Pen } from "lucide-react";

export function NewNodeDialog({ defaultChessboard, onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const [name, setName] = React.useState("");
  const [strengths, setStrengths] = React.useState("");
  const [weaknesses, setWeaknesses] = React.useState("");
  const [influenceLevel, setInfluenceLevel] = React.useState("medium");
  const [mainActor, setMainActor] = React.useState(false);
  const [chessboard, setChessboard] = React.useState(defaultChessboard);

  React.useEffect(() => {
    setChessboard(defaultChessboard);
  }, [defaultChessboard]);

  const handleOpenChange = (open) => {
    if (!open) {
      setName("");
      setStrengths("");
      setWeaknesses("");
      setInfluenceLevel("medium");
      setMainActor(false);
    }
    setIsOpen(open);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name,
      strengths,
      weaknesses,
      influenceLevel,
      mainActor,
      chessboard,
    });
    handleOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary">Ajouter un acteur</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Ajouter un acteur
          </DialogTitle>
          <form
            className="overflow-y-auto"
            type="submit"
            onSubmit={handleSubmit}
          >
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Checkbox
                    id="mainActor"
                    checked={mainActor}
                    onCheckedChange={() => setMainActor((prev) => !prev)}
                  />
                  <Label htmlFor="mainActor">
                    Cette structure est l'acteur principal étudié
                  </Label>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="strengths">👍 Forces</Label>
                  <Textarea
                    id="strengths"
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weaknesses">👎 Faiblesses</Label>
                  <Textarea
                    id="weaknesses"
                    value={weaknesses}
                    onChange={(e) => setWeaknesses(e.target.value)}
                  />
                </div>
                <div className="flex justify-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <Label htmlFor="influenceLevel">Niveau d'influence</Label>
                    <Select
                      id="influenceLevel"
                      value={influenceLevel}
                      onValueChange={(value) => setInfluenceLevel(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Faible</SelectItem>
                        <SelectItem value="medium">Normal</SelectItem>
                        <SelectItem value="high">Elevé</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Label htmlFor="chessboard">Echiquier</Label>
                    <Select
                      id="chessboard"
                      value={chessboard}
                      onValueChange={(value) => setChessboard(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="economical">Economique</SelectItem>
                        <SelectItem value="political">Géopolitique</SelectItem>
                        <SelectItem value="societal">Sociétal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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

export function NodeEditionDialog({ actor, onSave }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const [name, setName] = React.useState(actor.data.name);
  const [strengths, setStrengths] = React.useState(actor.data.strengths);
  const [weaknesses, setWeaknesses] = React.useState(actor.data.weaknesses);
  const [influenceLevel, setInfluenceLevel] = React.useState(
    actor.data.influenceLevel
  );
  const [mainActor, setMainActor] = React.useState(actor.data.mainActor);
  const [chessboard, setChessboard] = React.useState(actor.data.chessboard);

  React.useEffect(() => {
    setName(actor.data.name);
    setStrengths(actor.data.strengths);
    setWeaknesses(actor.data.weaknesses);
    setInfluenceLevel(actor.data.influenceLevel);
    setMainActor(actor.data.mainActor);
    setChessboard(actor.data.chessboard);
  }, [actor]);

  const handleOpenChange = (open) => {
    if (!open) {
      setName(actor.data.name);
      setStrengths(actor.data.strengths);
      setWeaknesses(actor.data.weaknesses);
      setInfluenceLevel(actor.data.influenceLevel);
      setMainActor(actor.data.mainActor);
      setChessboard(actor.data.chessboard);
    }
    setIsOpen(open);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...actor,
      data: {
        name,
        strengths,
        weaknesses,
        influenceLevel,
        mainActor,
        chessboard,
      },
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
            Modifier un acteur
          </DialogTitle>
          <form
            className="overflow-y-auto"
            type="submit"
            onSubmit={handleSubmit}
          >
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Checkbox
                    id="mainActor"
                    checked={mainActor}
                    onCheckedChange={() => setMainActor((prev) => !prev)}
                  />
                  <Label htmlFor="mainActor">
                    Cette structure est l'acteur principal étudié
                  </Label>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="strengths">👍 Forces</Label>
                  <Textarea
                    id="strengths"
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="weaknesses">👎 Faiblesses</Label>
                  <Textarea
                    id="weaknesses"
                    value={weaknesses}
                    onChange={(e) => setWeaknesses(e.target.value)}
                  />
                </div>
                <div className="flex justify-center gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="influenceLevel">Niveau d'influence</Label>
                    <Select
                      id="influenceLevel"
                      value={influenceLevel}
                      onValueChange={(value) => setInfluenceLevel(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Faible</SelectItem>
                        <SelectItem value="medium">Normal</SelectItem>
                        <SelectItem value="high">Elevé</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Label htmlFor="chessboard">Echiquier</Label>
                    <Select
                      id="chessboard"
                      value={chessboard}
                      onValueChange={(value) => setChessboard(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="economical">Economique</SelectItem>
                        <SelectItem value="political">Géopolitique</SelectItem>
                        <SelectItem value="societal">Sociétal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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
