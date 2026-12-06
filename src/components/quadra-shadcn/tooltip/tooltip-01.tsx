"use client";
import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

const HoverCardTooltipDemo = () => {
  return (
   
      <HoverCard >
        <HoverCardTrigger render={<Button variant='outline' />}>
          Hover Blog Tooltip
        </HoverCardTrigger>
        <HoverCardContent className="p-0 overflow-hidden">
          <div>
            <img
              src="/assets/blog/blog-img9.jpg"
              alt="Tooltip image"
              className="w-full"
            />
            <div className="p-3 flex flex-col gap-2">
              <p className="text-sm font-medium">About Blog</p>
              <p className="text-muted-foreground text-xs">
                This blog is a space where ideas, insights, and practical
                knowledge come together.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    
  );
};

export default HoverCardTooltipDemo;
