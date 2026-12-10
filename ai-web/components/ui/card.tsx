import * as React from "react";
import { cn } from "@/lib/utils";

function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-blue-50 bg-white text-blue-500 shadow-none dark:border-blue-800 dark:bg-blue-900 dark:text-white",
        className
      )}
      {...props}
    />
  );
}

export { Card };

