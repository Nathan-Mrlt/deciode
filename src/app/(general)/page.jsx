import { Deliverables } from "./components/Deliverables";

export default async function GeneralPage() {
  return (
    <main className="pt-4 px-4 flex-1 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Mes livrables</h1>
      <Deliverables />
    </main>
  );
}
