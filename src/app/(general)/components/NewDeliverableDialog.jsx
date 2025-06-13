import { useState } from "react";
import { CirclePlus } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createDeliverable } from "@/services";

export function NewDeliverableDialog() {
  const router = useRouter();
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    const template = "custom";
    const { _id } = await createDeliverable(name, template);
    router.push(`deliverable/${_id}/edit`);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-row items-center justify-center gap-2 border-dashed border border-neutral-300 bg-neutral-100 text-neutral-600 cursor-pointer">
          <CirclePlus size={15} strokeWidth={3} />
          <CardTitle>Créer un livrable</CardTitle>
        </Card>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Créer un livrable</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-5">
          <Label htmlFor="name">Nom</Label>
          <Input
            id="name"
            placeholder="Mon livrable"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <Button onClick={handleSubmit} disabled={name ? false : true}>
          Valider
        </Button>
      </DialogContent>
    </Dialog>
  );
}
