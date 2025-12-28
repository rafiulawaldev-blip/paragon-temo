import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

interface TeamData {
  teamName: string;
  totalTask: number;
  completed: number;
  workloadStatus: "Over load" | "Medium" | "Normal" | "High";
}

interface TeamTableProps {
  teams?: TeamData[];
  numberOfTeams?: number;
  workloadTrend?: string;
  trendText?: string;
}

const defaultTeams: TeamData[] = [
  { teamName: "Team 1", totalTask: 12, completed: 4, workloadStatus: "Over load" },
  { teamName: "Team 2", totalTask: 7, completed: 5, workloadStatus: "Medium" },
  { teamName: "Team 3", totalTask: 9, completed: 5, workloadStatus: "Normal" },
  { teamName: "Team 1", totalTask: 12, completed: 4, workloadStatus: "High" },
  { teamName: "Team 2", totalTask: 7, completed: 5, workloadStatus: "Medium" },
  { teamName: "Team 1", totalTask: 12, completed: 4, workloadStatus: "Over load" },
  { teamName: "Team 2", totalTask: 7, completed: 5, workloadStatus: "Medium" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Over load":
      return "bg-[#fee2e2] text-[#dc2626] border-[#fee2e2]";
    case "High":
      return "bg-[#fee2e2] text-[#dc2626] border-[#fee2e2]";
    case "Medium":
      return "bg-[#fef3c7] text-[#d97706] border-[#fef3c7]";
    case "Normal":
      return "bg-[#d1fae5] text-[#059669] border-[#d1fae5]";
    default:
      return "";
  }
};

export default function TeamTable({
  teams = defaultTeams,
  numberOfTeams = 12,
  workloadTrend = "4.3%",
  trendText = "Up work load",
}: TeamTableProps) {
  return (
    <div className="bg-white rounded-xl shadow border border-black/5 p-5 flex flex-col gap-5">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-3.5">
          <div className="text-[#46474a] text-sm font-inter font-normal leading-tight">
            Number of Team
          </div>
          <div className="flex items-center gap-2">
            <div className="text-[#242529] text-2xl font-inter font-semibold leading-8">
              {numberOfTeams}
            </div>
            <div className="flex items-center gap-2">
              <img
                src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761940431543-node-2787%3A21969-1761940431238.png"
                alt="Trending up"
                className="w-6 h-6"
              />
              <span className="text-[#0aa630] text-xs font-inter font-normal leading-none">
                {workloadTrend}
              </span>
              <span className="text-[#606060] text-xs font-inter font-normal leading-none">
                {trendText}
              </span>
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" className="h-auto px-2.5 py-1 border-black/5">
          <span className="text-[#242529] text-sm font-inter font-normal leading-tight">
            See all
          </span>
        </Button>
      </div>

      {/* Table */}
      <div className="w-full">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-black/5">
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Team name
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Total task
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Completed
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Work load statues
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.map((team, index) => (
              <TableRow key={index} className="border-b border-black/5">
                <TableCell className="text-[#242529] text-sm font-inter font-normal leading-tight px-3 py-3">
                  {team.teamName}
                </TableCell>
                <TableCell className="text-[#242529] text-sm font-inter font-normal leading-tight px-3 py-3">
                  {team.totalTask}
                </TableCell>
                <TableCell className="text-[#242529] text-sm font-inter font-normal leading-tight px-3 py-3">
                  {team.completed}
                </TableCell>
                <TableCell className="px-3 py-3">
                  <Badge
                    className={`${getStatusColor(
                      team.workloadStatus
                    )} px-1.5 py-0.5 rounded-lg text-sm font-inter font-normal leading-tight`}
                  >
                    {team.workloadStatus}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}