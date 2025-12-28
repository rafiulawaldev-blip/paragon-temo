import Header from "./Header";
import React from "react";
import StatCard from "./StatCard";
import Sidebar from "./Sidebar";
import ActiveTasksCard from "./ActiveTasksCard";
import TeamTable from "./TeamTable";
import PriorityTable from "./PriorityTable";

export default function Home() {
  return (
    <div className={"w-screen h-screen flex bg-gray-50 px-2 py-2"}>
      <Sidebar />
      <div className={"flex-1 overflow-auto"}>
        {/* Main content will go here */}
        <div
          className={
            "bg-gray-50 min-h-screen p-2 pt-[0px] flex flex-col gap-y-2"
          }
        >
          <Header className="mb-2" />
          <div className={"bg-gray-50"}>
            <div className={"grid grid-cols-3 gap-4"}>
              <StatCard
                title={"Total User"}
                value={"3066"}
                trend={"8.5%"}
                trendText={"Up from last month"}
                icon={
                  "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938488518-node-2787%3A21828-1761938488344.png"
                }
                iconBgColor={"#e8e7ff"}
                iconColor={"#6b6aff"}
              />
              <StatCard
                title={"Active Projects"}
                value={"124"}
                trend={"12.3%"}
                trendText={"Up from last month"}
                icon={
                  "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938488518-node-2787%3A21828-1761938488344.png"
                }
                iconBgColor={"#ffe7e7"}
                iconColor={"#ff6b6b"}
              />
              <StatCard
                title={"Completed Tasks"}
                value={"892"}
                trend={"5.2%"}
                trendText={"Up from last month"}
                icon={
                  "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938488518-node-2787%3A21828-1761938488344.png"
                }
                iconBgColor={"#e7fff0"}
                iconColor={"#00c853"}
              />
            </div>

            {/* Active Tasks Row */}
            <div className={"grid grid-cols-3 gap-4 mt-2"}>
              <ActiveTasksCard
                title="Active Tasks"
                value={67}
                total={100}
                trend="8.2%"
                trendText="Up from last month"
                color="#22c55e"
              />
              <ActiveTasksCard
                title="Pending Tasks"
                value={52}
                total={100}
                trend="5.7%"
                trendText="Up from last month"
                color="#eab308"
              />
              <ActiveTasksCard
                title="Completed Tasks"
                value={92}
                total={100}
                trend="5.7%"
                trendText="Up from last month"
                color="#3b82f6"
              />
            </div>

            {/* Tables Row */}
            <div className={"grid grid-cols-2 gap-4 mt-2"}>
              <TeamTable />
              <PriorityTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
