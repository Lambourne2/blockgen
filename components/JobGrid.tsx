"use client";

import { PreviewCard } from "./PreviewCard";

interface Job {
  id: string;
  title: string;
  status: "queued" | "processing" | "done" | "error";
  imageUrl?: string;
  createdAt: Date;
}

interface JobGridProps {
  jobs: Job[];
}

export function JobGrid({ jobs }: JobGridProps) {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-ink-muted text-lg">
          No builds yet. Upload a screenshot to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <div key={job.id} className="cursor-pointer">
          <PreviewCard
            status={job.status}
            imageUrl={job.imageUrl}
            title={job.title}
            showStatus
          />
        </div>
      ))}
    </div>
  );
}
