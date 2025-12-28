import { Mail, Bell, Sun, Grid3x3, ChevronRight, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';
import { format } from 'date-fns';

export default function Header() {
  const [date, setDate] = useState<Date>(new Date(2025, 5, 1)); // June 01, 2025

  return (
    <div className="h-24 rounded-xl shadow flex flex-col bg-white">
      {/* Top Row */}
      <div className="h-12 px-3 py-2.5 bg-white rounded-t-xl border border-black/5 flex justify-between items-center">
        <div className="pl-1 flex items-center gap-1.5">
          <h1 className="text-[#242529] text-base font-inter font-semibold leading-normal">
            Task & Ticket Management
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Mail Button */}
          <Button variant="outline" size="icon" className="w-7 h-7 rounded-lg border-black/5">
            <Mail className="w-3.5 h-3.5 text-[#242529]" strokeWidth={1.5} />
          </Button>
          
          {/* Notification Button */}
          <Button variant="outline" size="icon" className="w-7 h-7 rounded-lg border-black/5">
            <Bell className="w-3.5 h-3.5 text-[#242529]" strokeWidth={1.5} />
          </Button>
          
          {/* Theme Toggle */}
          <div className="h-7 py-1.5 rounded-2xl border border-black/5 flex items-center px-0.5">
            <Switch 
              defaultChecked 
              className="h-5 w-9 data-[state=checked]:bg-[#eeeff1] data-[state=unchecked]:bg-[#eeeff1]"
            >
              <Sun className="w-2.5 h-2.5 text-[#242529]" strokeWidth={1.5} />
            </Switch>
          </div>
          
          {/* Divider */}
          <Separator orientation="vertical" className="h-3.5 bg-[#eeeff1]" />
          
          {/* Apps Button */}
          <Button variant="ghost" size="icon" className="w-7 h-7">
            <Grid3x3 className="w-4 h-4 text-[#242529]" strokeWidth={1.5} />
          </Button>
          
          {/* User Avatar */}
          <Avatar className="w-5 h-5 border border-black/5">
            <AvatarImage 
              src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fgithub%7C4885048-1761938015459-node-2787%3A21785-1761938015300.png" 
              alt="User avatar"
            />
            <AvatarFallback>MF</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="h-12 px-3 py-2.5 bg-white rounded-b-xl border border-black/5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-black/60 text-sm font-inter font-normal leading-tight">
                Jessore Feed Ltd.
              </span>
              <ChevronRight className="w-4 h-4 text-black/60" strokeWidth={1.5} />
              <span className="text-[#242529] text-sm font-inter font-normal leading-tight">
                Dashboard
              </span>
            </div>
          </div>
        </div>
        
        {/* Date Picker */}
        <div className="flex items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="px-3 py-1 h-auto shadow-[0px_1px_2px_0px_rgba(0,0,0,0.10)] border-black/5">
                <CalendarIcon className="w-4 h-4 text-black/60 mr-2.5" strokeWidth={1.5} />
                <span className="text-black/60 text-sm font-inter font-normal leading-tight">
                  {format(date, 'MMMM dd, yyyy')}
                </span>
                <ChevronDown className="w-4 h-4 text-black/60 ml-2.5" strokeWidth={1.5} />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(newDate) => newDate && setDate(newDate)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}