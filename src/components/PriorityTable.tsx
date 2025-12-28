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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Edit, Trash2, Eye } from "lucide-react";

interface EmployeeData {
  name: string;
  avatar: string;
  role: string;
  teamName: string;
  priority: "High" | "Medium" | "Normal";
}

interface PriorityTableProps {
  employees?: EmployeeData[];
  totalMembers?: number;
}

const defaultEmployees: EmployeeData[] = [
  {
    name: "Hanna",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hanna",
    role: "Project lead",
    teamName: "Team name 1",
    priority: "High",
  },
  {
    name: "Lydia",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lydia",
    role: "Developer",
    teamName: "Team name 2",
    priority: "Normal",
  },
  {
    name: "Cooper",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Cooper",
    role: "Supervisor",
    teamName: "Team name 3",
    priority: "Medium",
  },
  {
    name: "Cooper",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Cooper2",
    role: "Supervisor",
    teamName: "Team name 4",
    priority: "Medium",
  },
  {
    name: "Hanna",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hanna2",
    role: "Project lead",
    teamName: "Team name 1",
    priority: "High",
  },
  {
    name: "Lydia",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lydia2",
    role: "Developer",
    teamName: "Team name 2",
    priority: "Normal",
  },
  {
    name: "Cooper",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Cooper3",
    role: "Supervisor",
    teamName: "Team name 3",
    priority: "Medium",
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "text-[#dc2626]";
    case "Medium":
      return "text-[#d97706]";
    case "Normal":
      return "text-[#059669]";
    default:
      return "";
  }
};

export default function PriorityTable({
  employees = defaultEmployees,
  totalMembers = 55,
}: PriorityTableProps) {
  return (
    <div className="bg-white rounded-xl shadow border border-black/5 p-5 flex flex-col gap-5">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-3.5">
          <div className="text-[#46474a] text-sm font-inter font-normal leading-tight">
            Priority Distribution
          </div>
          <div className="flex items-center gap-2">
            <div className="text-[#242529] text-2xl font-inter font-semibold leading-8">
              {totalMembers}
            </div>
            <div className="flex items-center gap-2">
              <img
                src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761940431543-node-2787%3A21969-1761940431238.png"
                alt="Trending up"
                className="w-6 h-6"
              />
              <span className="text-[#606060] text-xs font-inter font-normal leading-none">
                Total member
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
                Employee name
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Role
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Team name
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Priority
              </TableHead>
              <TableHead className="text-[#46474a] text-sm font-inter font-normal leading-tight px-3 py-2.5">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee, index) => (
              <TableRow key={index} className="border-b border-black/5">
                <TableCell className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-[#242529] text-sm font-inter font-normal leading-tight">
                      {employee.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-[#242529] text-sm font-inter font-normal leading-tight px-3 py-3">
                  {employee.role}
                </TableCell>
                <TableCell className="text-[#242529] text-sm font-inter font-normal leading-tight px-3 py-3">
                  {employee.teamName}
                </TableCell>
                <TableCell className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        employee.priority === "High"
                          ? "bg-[#dc2626]"
                          : employee.priority === "Medium"
                          ? "bg-[#d97706]"
                          : "bg-[#059669]"
                      }`}
                    />
                    <span
                      className={`text-sm font-inter font-normal leading-tight ${getPriorityColor(
                        employee.priority
                      )}`}
                    >
                      {employee.priority}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-3 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="text-[#46474a] hover:text-[#242529]">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}