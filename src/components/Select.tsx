
"use client";

import * as React from "react";
import * as RadixSelect from "@radix-ui/react-select";
import { cn } from "../utils/classNames";

interface SelectProps extends React.ComponentPropsWithoutRef<typeof RadixSelect.Root> {
  className?: string;
  children: React.ReactNode;
}

const Select = ({ className, children, ...props }: SelectProps) => (
  <RadixSelect.Root {...props}>
    <RadixSelect.Trigger
      className={cn(
        "inline-flex items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-slate-800 dark:text-white",
        className
      )}
    >
      <RadixSelect.Value />
      <RadixSelect.Icon />
    </RadixSelect.Trigger>
    <RadixSelect.Content className="bg-white dark:bg-slate-800 rounded-md shadow-md">
      {children}
    </RadixSelect.Content>
  </RadixSelect.Root>
);

Select.displayName = "Select";

export { Select };
export const SelectGroup = RadixSelect.Group;
export const SelectItem = RadixSelect.Item;
export const SelectTrigger = RadixSelect.Trigger;
export const SelectValue = RadixSelect.Value;
export const SelectContent = RadixSelect.Content;
