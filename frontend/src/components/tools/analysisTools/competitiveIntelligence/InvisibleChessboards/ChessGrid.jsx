import { Badge } from "@/components/ui/badge";

export function ChessGrid() {
  return (
    <div className="w-full h-full flex flex-col justify-center relative">
      <div className="absolute h-full w-full flex flex-col justify-between py-4">
        <div className="w-full flex justify-between">
          <div className="w-2/8 flex justify-center">
            <Badge variant="secondary">Favorables</Badge>
          </div>
          <div className="w-4/8 flex justify-center">
            <Badge variant="secondary">Plus ou moins favorables</Badge>
          </div>
          <div className="w-2/8 flex justify-center">
            <Badge variant="secondary">Hésitants</Badge>
          </div>
        </div>
        <div className="w-full flex justify-center">
          <Badge variant="secondary">Neutres</Badge>
        </div>
        <div className="w-full flex justify-between">
          <div className="w-2/8 flex justify-center">
            <Badge variant="secondary">Passifs</Badge>
          </div>
          <div className="w-4/8 flex justify-center">
            <Badge variant="secondary">Plus ou moins hostiles</Badge>
          </div>
          <div className="w-2/8 flex justify-center">
            <Badge variant="secondary">Hostiles</Badge>
          </div>
        </div>
      </div>
      <div className="w-full aspect-square grid grid-cols-8 grid-rows-8 bg-white border rounded-md">
        <div className="border bg-blue-500 rounded-tl-md"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-green-500"></div>
        <div className="border bg-green-500 rounded-tr-md"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-green-500"></div>
        <div className="border bg-green-500 "></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-blue-500"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-yellow-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-green-300"></div>
        <div className="border bg-green-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-green-300 rounded-bl-md"></div>
        <div className="border bg-green-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-orange-300"></div>
        <div className="border bg-red-400"></div>
        <div className="border bg-red-400 rounded-br-md"></div>
      </div>
    </div>
  );
}
