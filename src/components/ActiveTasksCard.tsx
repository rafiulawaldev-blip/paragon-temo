import { ChartContainer } from "@/components/ui/chart";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

interface ActiveTasksCardProps {
  title?: string;
  value?: number;
  total?: number;
  trend?: string;
  trendText?: string;
  color?: string;
}

export default function ActiveTasksCard({
  title = "Active Tasks",
  value = 67,
  total = 100,
  trend = "8.2%",
  trendText = "Up from last month",
  color = "#22c55e",
}: ActiveTasksCardProps) {
  const percentage = (value / total) * 100;

  const chartData = [{ name: "tasks", value: percentage, fill: color }];

  const chartConfig = {
    tasks: {
      label: title,
      color: color,
    },
  };

  return (
    <div className="py-5 bg-white rounded-xl shadow border border-black/5 flex flex-col justify-start items-start gap-5">
      {/* Header */}
      <div className="w-full px-5 flex justify-between items-start">
        <div className="text-[#46474a] text-sm font-inter font-normal leading-tight">
          {title}
        </div>
        <div className="px-2.5 py-1 rounded-md border border-black/5 flex items-center gap-1.5">
          <span className="text-[#242529] text-sm font-inter font-normal leading-tight">
            See all
          </span>
        </div>
      </div>
      {/* Chart */}
      <div className="w-full px-5 flex justify-center items-center">
        <div className="relative w-[200px] h-[200px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <RadialBarChart
              data={chartData}
              startAngle={90}
              endAngle={90 + 360}
              innerRadius={60}
              outerRadius={80}
              barSize={20}
              width={200}
              height={200}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: "#e5e7eb" }}
                dataKey="value"
                cornerRadius={10}
              />
            </RadialBarChart>
          </ChartContainer>

          {/* Center Text */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="text-[#242529] text-[30px] font-inter font-bold leading-9 text-center">
              {value}
            </div>
            <div className="text-[#46474a] text-xs font-inter font-normal leading-4 text-center">
              {title.split(' ')[0]} task
            </div>
          </div>
        </div>
      </div>
      {/* Trend */}
      <div className="w-full px-5 flex justify-start items-center gap-2">
        <img
          src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761939073419-node-2787%3A21904-1761939073092.png"
          alt="Trending up"
          className="w-6 h-6"
        />
        <div className="flex items-center">
          <span className="text-[#0aa630] text-xs font-inter font-normal leading-none">
            {trend}
          </span>
          <span className="text-[#606060] text-xs font-inter font-normal leading-none ml-1">
            {trendText}
          </span>
        </div>
      </div>
    </div>
  );
}