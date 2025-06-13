import * as React from "react";

import { Button } from "@/components/ui/button";
import { Title } from "../Title";

import {
  getDeliverableItem,
  updateDeliverableItem,
  renameDeliverableItem,
} from "@/services";

import { ChevronDown, ChevronUp, Trash2, Settings } from "lucide-react";

import {
  Bar,
  BarChart as ShadcnBarChart,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Chart settings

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

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { X } from "lucide-react";

function ChartSettings({ onUpdate, toolData }) {
  const [open, setOpen] = React.useState(false);

  const [displayLayout, setDisplayLayout] = React.useState(
    toolData.displayLayout
  );
  const [seriesName, setSeriesName] = React.useState(toolData.seriesName);
  const [prefix, setPrefix] = React.useState(toolData.prefix);
  const [sufix, setSufix] = React.useState(toolData.sufix);
  const [chartData, setChartData] = React.useState(toolData.chartData);

  const handleSave = () => {
    const { color } = toolData;
    onUpdate({ displayLayout, seriesName, color, prefix, sufix, chartData });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="icon">
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Configurer le graphique
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="flex flex-col gap-4 px-6 py-4 text-neutral-950">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="displayLayout">Affichage</Label>
                  <Select
                    id="displayLayout"
                    value={displayLayout}
                    onValueChange={(value) => setDisplayLayout(value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vertical">Vertical</SelectItem>
                      <SelectItem value="horizontal">Horizontal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="seriesName">Nom de la série</Label>
                  <Input
                    id="seriesName"
                    type="text"
                    value={seriesName}
                    onChange={(e) => setSeriesName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="prefix">Préfixe</Label>
                  <Input
                    id="prefix"
                    type="text"
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="sufix">Suffixe</Label>
                  <Input
                    id="sufix"
                    type="text"
                    value={sufix}
                    onChange={(e) => setSufix(e.target.value)}
                  ></Input>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Données du graphique</Label>
                  <div className="flex flex-col gap-1">
                    {chartData?.map((bar, i) => (
                      <div key={i} className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="label"
                          value={chartData[i].label}
                          onChange={(e) => {
                            const chartDataCopy = [...chartData];
                            chartDataCopy[i].label = e.target.value;
                            setChartData(chartDataCopy);
                          }}
                        />
                        <Input
                          type="number"
                          placeholder="0"
                          value={chartData[i].value}
                          onChange={(e) => {
                            const chartDataCopy = [...chartData];
                            chartDataCopy[i].value =
                              parseFloat(e.target.value) || 0;
                            setChartData(chartDataCopy);
                          }}
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setChartData(
                              chartData.filter(
                                (data, dataIndex) => dataIndex !== i
                              )
                            );
                          }}
                        >
                          <X />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      setChartData([...chartData, { label: "", value: 0 }])
                    }
                  >
                    Ajouter
                  </Button>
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

export default function BarChart({
  id,
  deliverableId,
  editMode,
  isFirst,
  isLast,
  onMoveDown,
  onMoveUp,
  onDelete,
}) {
  const [toolData, setToolData] = React.useState(null);
  const [toolTitle, setToolTitle] = React.useState(null);

  React.useEffect(() => {
    getDeliverableItem(deliverableId, id).then((deliverableItem) => {
      const { title, data } = deliverableItem;
      setToolData(data);
      setToolTitle(title);
    });
  }, []);

  const handleRenameDeliverableItem = (newTitle) => {
    renameDeliverableItem(deliverableId, id, newTitle).then(() =>
      setToolTitle(newTitle)
    );
  };

  const handleSave = (data) => {
    console.log(data);
    updateDeliverableItem(deliverableId, id, data).then(() =>
      setToolData(data)
    );
  };

  const getConfig = () => {
    const config = [
      [
        toolData.seriesName,
        { label: toolData.seriesName, color: toolData.color },
      ],
    ];

    return toolData && Object.fromEntries(config);
  };

  const editBar = (
    <div className="flex flex-row justify-end items-center gap-2 mb-2">
      <Button
        variant="secondary"
        disabled={isFirst}
        size="icon"
        onClick={() => onMoveDown(id)}
      >
        <ChevronUp />
      </Button>
      <Button
        variant="secondary"
        disabled={isLast}
        size="icon"
        onClick={() => onMoveUp(id)}
      >
        <ChevronDown />
      </Button>
      {toolData && <ChartSettings toolData={toolData} onUpdate={handleSave} />}
      <Button variant="secondary" size="icon" onClick={() => onDelete(id)}>
        <Trash2 />
      </Button>
    </div>
  );

  return (
    <div className="w-full mt-6">
      {editMode && editBar}
      <div className="flex flex-col gap-4">
        {editMode ? (
          <Title title={toolTitle} onRename={handleRenameDeliverableItem} />
        ) : (
          <h2 className="scroll-m-20 text-xl font-semibold tracking-tight mb-2">
            {toolTitle}
          </h2>
        )}
        {toolData && (
          <ChartContainer
            config={getConfig}
            className={"h-[300px] w-2/3 m-auto"}
          >
            <ShadcnBarChart
              accessibilityLayer
              data={toolData?.chartData}
              layout={toolData?.displayLayout}
            >
              <XAxis
                type={
                  toolData?.displayLayout === "vertical" ? "number" : "category"
                }
                dataKey={
                  toolData?.displayLayout === "vertical" ? "value" : "label"
                }
                hide={toolData?.displayLayout === "vertical"}
                tickLine={false}
                axisLine={toolData?.displayLayout === "horizontal"}
              />
              <YAxis
                dataKey={
                  toolData?.displayLayout === "vertical" ? "label" : "value"
                }
                type={
                  toolData?.displayLayout === "vertical" ? "category" : "number"
                }
                tickLine={false}
                tickMargin={10}
                axisLine={toolData?.displayLayout === "vertical"}
                hide={toolData?.displayLayout === "horizontal"}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    nameKey={toolData.seriesName}
                    hideIndicator
                    formatter={(value) => [
                      toolData.seriesName,
                      " ",
                      toolData.prefix + value + toolData.sufix,
                    ]}
                  />
                }
              />
              <Bar dataKey="value" fill={toolData.color} radius={5}></Bar>
            </ShadcnBarChart>
          </ChartContainer>
        )}
      </div>
    </div>
  );
}
