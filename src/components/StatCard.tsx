import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  title?: string;
  value?: string;
  trend?: string;
  trendText?: string;
  icon?: string;
  iconBgColor?: string;
  iconColor?: string;
}

export default function StatCard({ 
  title = "Total User",
  value = "3066",
  trend = "8.5%",
  trendText = "Up from last month",
  icon = "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938488518-node-2787%3A21828-1761938488344.png",
  iconBgColor = "#e8e7ff",
  iconColor = "#6b6aff"
}: StatCardProps) {
  return (
    <div className="h-[153px] py-5 bg-white rounded-xl shadow border border-black/5 flex flex-col justify-start items-start gap-[23px]">
      {/* Top Section */}
      <div className="w-full px-5 flex justify-between items-start">
        <div className="flex flex-col justify-start items-start gap-3.5">
          <div className="text-[#46474a] text-sm font-inter font-normal leading-tight">
            {title}
          </div>
          <div className="text-[#242529] text-2xl font-inter font-semibold leading-loose">
            {value}
          </div>
        </div>
        
        {/* Icon - Square Background */}
        <div className="w-[60px] h-[60px] rounded-xl flex items-center justify-center" style={{ backgroundColor: iconBgColor }}>
          <div className="w-8 h-8" style={{ 
            WebkitMaskImage: `url(${icon})`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: `url(${icon})`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            backgroundColor: iconColor
          }} />
        </div>
      </div>

      {/* Bottom Section - Trend */}
      <div className="w-full px-5 flex justify-start items-center gap-2">
        <img 
          src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938488524-node-2787%3A21837-1761938488344.png"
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