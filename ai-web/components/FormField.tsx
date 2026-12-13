import type { LucideIcon } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function FormField({
  label,
  icon: Icon,
  hint,
  trailing,
  className,
  ...props
}: InputProps & {
  label: string;
  icon?: LucideIcon;
  hint?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-theme-primary">{label}</label>
      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <Icon className="h-5 w-5 text-theme-muted" />
          </div>
        )}
        <Input className={cn("h-12 rounded-xl", Icon && "pl-12", trailing && "pr-12", className)} {...props} />
        {trailing && <div className="absolute inset-y-0 right-0 flex items-center pr-4">{trailing}</div>}
      </div>
      {hint && <p className="mt-1 text-xs text-blue-500">{hint}</p>}
    </div>
  );
}
