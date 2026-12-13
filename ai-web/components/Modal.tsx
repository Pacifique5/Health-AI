import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Modal({
  onClose,
  title,
  children,
  panelClassName,
}: {
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  panelClassName?: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-sm">
      <div className={cn("glass flex max-h-[90vh] w-full flex-col overflow-hidden rounded-3xl shadow-2xl", panelClassName)}>
        <div className="flex items-center justify-between border-b border-blue-50 px-6 py-4">
          {title ? <h2 className="text-2xl font-bold text-blue-400">{title}</h2> : <span />}
          <Button onClick={onClose} variant="ghost" size="sm" className="rounded-xl" aria-label="Close">
            <X className="h-5 w-5" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
