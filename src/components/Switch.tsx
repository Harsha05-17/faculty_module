import * as React from "react";
import * as RadixSwitch from "@radix-ui/react-switch";
import { cn } from "../utils/classNames";

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof RadixSwitch.Root> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked, onCheckedChange, className, ...props }, ref) => (
    <RadixSwitch.Root
      ref={ref}
      checked={checked}
      onCheckedChange={onCheckedChange}
      className={cn(
        "w-8 h-5 rounded-full bg-gray-300 data-[state=checked]:bg-primary transition-colors relative",
        className
      )}
      {...props}
    >
      <RadixSwitch.Thumb className="block w-4 h-4 bg-white rounded-full shadow absolute left-0 top-0 transition-transform data-[state=checked]:translate-x-3" />
    </RadixSwitch.Root>
  )
);

Switch.displayName = "Switch";
