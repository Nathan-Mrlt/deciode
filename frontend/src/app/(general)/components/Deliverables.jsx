"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getDeliverables } from "@/services";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NewDeliverableDialog } from "./NewDeliverableDialog";
import Image from "next/image";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Deliverables() {
  const [deliverables, setDeliverables] = useState([]);

  useEffect(() => {
    getDeliverables().then((data) => setDeliverables(data));
  }, []);

  return (
    <div className="flex-1 grid auto-rows-min gap-4 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 overflow-auto">
      {deliverables.map((deliverable) => (
        <Link
          key={deliverable._id}
          href={`/deliverable/${deliverable._id}/edit`}
        >
          <Card className="h-full pt-0">
            {deliverable.thumbnail ? (
              <Image
                src={deliverable.thumbnail.url}
                alt="image du livrable"
                width={deliverable.thumbnail.width}
                height={deliverable.thumbnail.height}
                className="w-full h-40 object-cover rounded-t-md"
              />
            ) : (
              <Image
                src="/defaultThumbnail.jpg"
                alt="image du livrable"
                width={940}
                height={788}
                className="w-full h-40 object-cover rounded-t-md"
              />
            )}
            <CardHeader className="gap-4">
              <CardTitle>{deliverable.name}</CardTitle>
              <div className="flex gap-2 items-center">
                <Avatar className="size-6">
                  <AvatarFallback className="bg-[#4f4747] text-white font-semibold">
                    {deliverable.createdBy.firstname &&
                      deliverable.createdBy.lastname &&
                      deliverable.createdBy.firstname[0].toUpperCase() +
                        deliverable.createdBy.lastname[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <CardDescription>{`${deliverable.createdBy.firstname} ${deliverable.createdBy.lastname}`}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      ))}
      <NewDeliverableDialog />
    </div>
  );
}
