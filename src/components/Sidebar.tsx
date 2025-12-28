import { ChevronRight, ChevronDown, PanelLeft, Search, PanelRight, Check } from "lucide-react";
import React, { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Import SVG icons
import DashboardIcon from "/images/Dashboard.svg";
import MyTaskIcon from "/images/My Task.svg";
import ProjectsIcon from "/images/Projects.svg";
import ProjectNameIcon from "/images/Project Name.svg";
import TasksIcon from "/images/Tasks.svg";
import TeamIcon from "/images/Team.svg";
import SupportIcon from "/images/Support.svg";
import ReportsIcon from "/images/Reports.svg";
import SettingsIcon from "/images/settings.svg";
import QuickActionsIcon from "/images/Quick Actions.svg";
import ParagonLogo from "/images/Paragon Logo.png";
import JessoreLogo from "/images/Jessore Logo.png";

export default function Sidebar() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("Jessore Feed Ltd.");

  const companies = [
    { name: "Jessore Feed Ltd.", logo: JessoreLogo },
    { name: "Paragon Industries", logo: ParagonLogo },
    { name: "Tech Solutions Inc.", logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tech" },
    { name: "Global Ventures", logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Global" },
  ];

  if (isCollapsed) {
    return (
      <TooltipProvider>
        <div className="w-[60px] bg-white border border-gray-200 flex flex-col rounded-xl shadow-sm">
          {/* Header - Collapsed */}
          <div className="p-2 border-b border-gray-200">
            <div className="flex items-center justify-center">
              <button 
                onClick={() => setIsCollapsed(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <PanelRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Navigation - Collapsed */}
          <nav className="flex-1 p-2 overflow-y-auto flex flex-col items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center bg-gray-100 rounded-lg p-2">
                  <img src={DashboardIcon} alt="Dashboard" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Dashboard</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={MyTaskIcon} alt="My Task" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">My Task</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={ProjectsIcon} alt="Projects" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Projects</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={TeamIcon} alt="Team" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Team</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={SupportIcon} alt="Support" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Support Tickets</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={ReportsIcon} alt="Reports" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Reports</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button className="w-full flex items-center justify-center hover:bg-gray-50 rounded-lg p-2">
                  <img src={SettingsIcon} alt="Settings" className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Settings</TooltipContent>
            </Tooltip>
          </nav>
        </div>
      </TooltipProvider>
    );
  }

  return (
    <div className="w-[260px] bg-white border border-gray-200 flex flex-col rounded-xl shadow-sm">
      {/* Header */}
      <div className="p-4 px-0 py-0">
        <div className="flex items-center justify-between pb-3 border-b border-gray-200 pl-3 pr-3 pt-3">
          <div className="flex items-center gap-2">
            <img
              src={ParagonLogo}
              alt="Paragon"
              className=" w-[23px] h-[23px]"
            />
            <span className="font-semibold text-gray-900">Paragon Group</span>
          </div>
          <button 
            onClick={() => setIsCollapsed(true)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <PanelLeft className="w-4 h-4 text-gray-600 text-card" />
          </button>
        </div>

        {/* Company Selector */}
        <div className="border-b border-gray-200">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-full flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg justify-start gap-x-[15px] pb-3 pt-3">
                <div className="flex justify-center items-center gap-x-[10.5px]">
                  <img
                    src={companies.find(c => c.name === selectedCompany)?.logo}
                    alt={selectedCompany}
                    className=" w-[21px] h-[21px] ml-[3.75px]"
                  />
                  <span className="text-sm font-medium text-gray-900 flex-1 text-left">
                    {selectedCompany}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[228px]">
              {companies.map((company) => (
                <DropdownMenuItem
                  key={company.name}
                  onClick={() => setSelectedCompany(company.name)}
                  className="flex items-center gap-2"
                >
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-5 h-5 rounded"
                  />
                  <span className="flex-1">{company.name}</span>
                  {selectedCompany === company.name && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Quick Actions */}
        <div className="px-3 py-3 flex justify-center items-center gap-x-[6px]">
          <button className="w-full flex items-center gap-3 rounded-lg border border-gray-200 px-1 py-1 gap-x-1">
            <img
              src={QuickActionsIcon}
              alt="Quick Actions"
              className="h-5 text-muted-foreground size-4"
            />
            <span className="text-sm text-gray-900 font-medium flex-1 text-left">
              Quick actions
            </span>
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-1 bg-white py-0.5 rounded border border-gray-200 px-[4.25px]">
                <span className="text-xs text-gray-500">⌘K</span>
              </div>
            </div>
          </button>
          <div className="flex justify-center items-center gap-x-[4px] border rounded-lg px-[4.5px] py-[3.75px]">
            <Search className={"w-3.5 h-3.5 text-gray-500"}></Search>
            <div
              className={
                "flex items-center gap-1 bg-white px-1.5 py-0.5 rounded border border-gray-200"
              }
            >
              <span className={"text-xs text-gray-500"}>/</span>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="flex-1 p-2 overflow-y-auto">
        {/* Dashboard */}
        <button className="w-full flex items-center gap-2 bg-gray-100 rounded-lg mb-1 p-1.5">
          <img src={DashboardIcon} alt="Dashboard" className="w-4 h-4" />
          <span className="text-sm font-medium text-gray-900">Dashboard</span>
        </button>

        {/* My Task */}
        <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg mb-1">
          <img src={MyTaskIcon} alt="My Task" className="w-4 h-4" />
          <span className="text-sm text-gray-700">My Task</span>
        </button>

        {/* Projects */}
        <div className="mb-1">
          <button
            onClick={() => setIsProjectsOpen(!isProjectsOpen)}
            className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg"
          >
            <img src={ProjectsIcon} alt="Projects" className="w-4 h-4" />
            <span className="text-sm text-gray-700 flex-1 text-left">
              Projects
            </span>
            <ChevronRight
              className={`w-4 h-4 text-gray-500 transition-transform ${isProjectsOpen ? "rotate-90" : ""}`}
            />
          </button>

          {isProjectsOpen && (
            <div className="ml-6 mt-1 border-l">
              <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg">
                <img
                  src={ProjectNameIcon}
                  alt="Project Name"
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Project Name</span>
              </button>
              <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg">
                <img src={TasksIcon} alt="Tasks" className="w-4 h-4" />
                <span className="text-sm text-gray-700">Tasks</span>
              </button>
            </div>
          )}
        </div>

        {/* Team */}
        <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg mb-1">
          <img src={TeamIcon} alt="Team" className="w-4 h-4" />
          <span className="text-sm text-gray-700">Team</span>
        </button>

        {/* Support Tickets */}
        <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg mb-1">
          <img src={SupportIcon} alt="Support" className="w-4 h-4" />
          <span className="text-sm text-gray-700">Support Tickets</span>
        </button>

        {/* Reports */}
        <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg mb-1">
          <img src={ReportsIcon} alt="Reports" className="w-4 h-4" />
          <span className="text-sm text-gray-700">Reports</span>
        </button>

        {/* Settings */}
        <button className="w-full flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg">
          <img src={SettingsIcon} alt="Settings" className="w-4 h-4" />
          <span className="text-sm text-gray-700">Settings</span>
        </button>
      </nav>
    </div>
  );
}