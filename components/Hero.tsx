"use client";

import { useState } from "react";
import { UploadCard } from "./UploadCard";
import { PreviewCard } from "./PreviewCard";
import { JobGrid } from "./JobGrid";

export function Hero() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<"idle" | "queued" | "processing" | "done" | "error">("idle");

  const handleUpload = (file: File) => {
    // Create preview URL
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
    setJobStatus("queued");
    
    // TODO: Upload to Firebase and create job
    console.log("Uploading file:", file.name);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-ink mb-4">
            From Screenshot to Structure
          </h1>
          <p className="text-lg md:text-xl text-ink-muted max-w-2xl mx-auto">
            Transform your Minecraft screenshots into detailed build structures using AI-powered analysis.
          </p>
        </div>

        {/* Upload and Preview Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <UploadCard onUpload={handleUpload} />
          {uploadedImage && (
            <PreviewCard 
              status={jobStatus} 
              imageUrl={uploadedImage}
              title="Preview"
            />
          )}
        </div>

        {/* Generated Build Preview */}
        {uploadedImage && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-ink mb-6">
              Generated Build Preview
            </h2>
            <PreviewCard 
              status={jobStatus} 
              imageUrl={uploadedImage}
              title="Castle Build"
              showStatus
            />
          </div>
        )}
      </section>

      {/* My Builds Section */}
      <section className="bg-card/30 py-16">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-ink mb-8">
            My Builds
          </h2>
          <JobGrid jobs={[]} />
        </div>
      </section>
    </div>
  );
}
