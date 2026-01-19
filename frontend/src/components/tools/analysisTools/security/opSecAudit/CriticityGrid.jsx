import { Badge } from "@/components/ui/badge";

export function CriticityGrid({ data }) {
  return (
    <div>
      <div className="w-full flex justify-center items-center gap-4 mb-4">
        <Badge className="bg-green-300 text-sm" variant="outline">
          Risque faible
        </Badge>
        <Badge className="bg-yellow-300 text-sm" variant="outline">
          Risque à surveiller
        </Badge>
        <Badge className="bg-orange-300 text-sm" variant="outline">
          Risque à diminuer
        </Badge>
        <Badge className="bg-red-300 text-sm" variant="outline">
          Risque prioritaire
        </Badge>
      </div>
      <div className="w-full grid auto-rows-min grid-cols-6 grid-rows-6">
        <div className="row-span-4 col-span-1 border rounded-tl-md bg-gray-50 flex items-center justify-center font-semibold text-center text-sm p-2">
          Gravité de l'impact du risque
        </div>
        <div className="row-span-1 col-span-1 border h-min-14 bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Castrophique
        </div>
        {/* severity: catastrophic | probability: veryUnlikely */}
        <div className="row-span-1 col-span-1 border bg-yellow-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "catastrophic" &&
                item.probability === "veryUnlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: catastrophic | probability: unlikely */}
        <div className="row-span-1 col-span-1 border bg-orange-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "catastrophic" &&
                item.probability === "unlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: catastrophic | probability: likely */}
        <div className="row-span-1 col-span-1 border bg-red-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "catastrophic" &&
                item.probability === "likely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: catastrophic | probability: veryLikely */}
        <div className="row-span-1 col-span-1 border bg-red-300 rounded-tr-md p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "catastrophic" &&
                item.probability === "veryLikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Grave
        </div>
        {/* severity: serious | probability: veryUnlikely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "serious" &&
                item.probability === "veryUnlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: serious | probability: unlikely */}
        <div className="row-span-1 col-span-1 border bg-yellow-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "serious" && item.probability === "unlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: serious | probability: likely */}
        <div className="row-span-1 col-span-1 border bg-orange-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "serious" && item.probability === "likely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: serious | probability: veryLikely */}
        <div className="row-span-1 col-span-1 border bg-red-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "serious" && item.probability === "veryLikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Majeur
        </div>
        {/* severity: major | probability: veryUnlikely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "major" && item.probability === "veryUnlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: major | probability: unlikely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "major" && item.probability === "unlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: major | probability: likely */}
        <div className="row-span-1 col-span-1 border bg-yellow-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "major" && item.probability === "likely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: major | probability: veryLikely */}
        <div className="row-span-1 col-span-1 border bg-orange-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "major" && item.probability === "veryLikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Mineur
        </div>
        {/* severity: minor | probability: veryUnlikely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "minor" && item.probability === "veryUnlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: minor | probability: unlikely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "minor" && item.probability === "unlikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: minor | probability: likely */}
        <div className="row-span-1 col-span-1 border bg-green-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "minor" && item.probability === "likely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        {/* severity: minor | probability: veryLikely */}
        <div className="row-span-1 col-span-1 border bg-yellow-300 p-2 flex justify-center items-center gap-2 flex-wrap">
          {data
            .filter(
              (item) =>
                item.severity === "minor" && item.probability === "veryLikely"
            )
            .map((item) => (
              <div
                key={item.id}
                className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6 text-sm"
              >
                {item.index}
              </div>
            ))}
        </div>
        <div className="row-span-2 col-span-2 border rounded-bl-md bg-gray-50 p-2"></div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Improbable
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Peu probable
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Probable
        </div>
        <div className="row-span-1 col-span-1 border bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Très probable
        </div>
        <div className="row-span-1 col-span-4 border text-center rounded-br-md bg-gray-50 flex items-center justify-center font-semibold text-sm p-2">
          Probabilité du risque
        </div>
      </div>
    </div>
  );
}
