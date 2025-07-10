import { Deliverables } from "./components/Deliverables";

export default async function GeneralPage() {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="px-4 pt-8 flex flex-col gap-4 w-full">
        <h1 className="text-2xl font-semibold">Mes livrables</h1>
        <Deliverables />
      </div>
    </main>
  );
}
