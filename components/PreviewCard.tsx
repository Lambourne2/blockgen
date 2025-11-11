"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Loader2, CheckCircle, XCircle, Clock } from "lucide-react";

interface PreviewCardProps {
  status: "queued" | "processing" | "done" | "error" | "idle";
  imageUrl?: string;
  title?: string;
  showStatus?: boolean;
}

const statusConfig = {
  idle: { label: "Idle", icon: Clock, color: "text-ink-muted" },
  queued: { label: "Queued", icon: Clock, color: "text-accent" },
  processing: { label: "Processing", icon: Loader2, color: "text-accent" },
  done: { label: "Done", icon: CheckCircle, color: "text-green-500" },
  error: { label: "Error", icon: XCircle, color: "text-red-500" },
};

export function PreviewCard({ status, imageUrl, title, showStatus = false }: PreviewCardProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="flex flex-col rounded-lg border border-accent/30 bg-card shadow-card overflow-hidden accent-glow transition-all hover:shadow-accent-glow">
      {/* Image Preview */}
      <div className="relative aspect-video bg-ink/5 flex items-center justify-center">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title || "Preview"}
            fill
            className="object-cover"
          />
        ) : (
          <div className="text-ink-muted text-sm">No preview available</div>
        )}
      </div>

      {/* Caption Row */}
      {showStatus && (
        <div className="flex items-center justify-between p-4 border-t border-accent/20">
          <span className="text-sm font-medium text-ink">
            {title || "Untitled Build"}
          </span>
          <div className={cn("flex items-center gap-2 text-sm font-medium", config.color)}>
            <Icon className={cn("w-4 h-4", status === "processing" && "animate-spin")} />
            <span>{config.label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
