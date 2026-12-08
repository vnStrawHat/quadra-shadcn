"use client";

import { SparklesIcon } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// The same dialog, entering a different way from each button.
const animations = [
  {
    label: "Slide from Top",
    className:
      "data-open:slide-in-from-top-8 data-closed:slide-out-to-top-8 data-open:zoom-in-100 data-closed:zoom-out-100",
  },
  {
    label: "Slide from Bottom",
    className:
      "data-open:slide-in-from-bottom-8 data-closed:slide-out-to-bottom-8 data-open:zoom-in-100 data-closed:zoom-out-100",
  },
  {
    label: "Slide from Left",
    className:
      "data-open:slide-in-from-left-8 data-closed:slide-out-to-left-8 data-open:zoom-in-100 data-closed:zoom-out-100",
  },
  {
    label: "Slide from Right",
    className:
      "data-open:slide-in-from-right-8 data-closed:slide-out-to-right-8 data-open:zoom-in-100 data-closed:zoom-out-100",
  },
  {
    label: "Zoom In",
    className: "data-open:zoom-in-50! data-closed:zoom-out-50",
  },
  {
    label: "Zoom Out",
    className: "data-open:zoom-in-150! data-closed:zoom-out-150",
  },
];

export default function Dialog01() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {animations.map((animation) => (
        <Dialog key={animation.label}>
          <DialogTrigger render={<Button variant="outline" className="cursor-pointer" />}>
            {animation.label}
          </DialogTrigger>
          <DialogContent
            className={`${animation.className} duration-300 [[data-slot=dialog-overlay]:has(~_&)]:duration-300`}
            showCloseButton={false}
          >
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex items-center justify-center size-10 rounded-full bg-(--primary-ink,var(--primary))/10 text-(--primary-ink,var(--primary))">
                <SparklesIcon size={20} />
              </div>
              <DialogHeader className="items-center">
                <DialogTitle>{animation.label}</DialogTitle>
                <DialogDescription>
                  This dialog enters with the {animation.label.toLowerCase()}{" "}
                  animation and leaves the way it came.
                </DialogDescription>
              </DialogHeader>
              <div className="flex gap-2 w-full">
                <DialogClose
                  render={<Button variant="outline" className="flex-1 cursor-pointer" />}
                >
                  Close
                </DialogClose>
                <DialogClose render={<Button className="flex-1 cursor-pointer" />}>
                  Got it
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
