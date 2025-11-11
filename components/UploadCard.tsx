"use client";

import { useCallback, useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface UploadCardProps {
  onUpload: (file: File) => void;
}

export function UploadCard({ onUpload }: UploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => 
      file.type === "image/png" || file.type === "image/jpeg"
    );

    if (imageFile && imageFile.size <= 15 * 1024 * 1024) {
      onUpload(imageFile);
    } else {
      alert("Please upload a PNG or JPG image under 15MB");
    }
  }, [onUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size <= 15 * 1024 * 1024) {
        onUpload(file);
      } else {
        alert("Please upload an image under 15MB");
      }
    }
  }, [onUpload]);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        "relative flex flex-col items-center justify-center p-8 rounded-lg border-2 border-dashed transition-all cursor-pointer group",
        isDragging
          ? "border-accent bg-accent/5 shadow-accent-glow"
          : "border-card-border hover:border-accent/50 hover:bg-card/50"
      )}
    >
      <Upload 
        className={cn(
          "w-12 h-12 mb-4 transition-colors",
          isDragging ? "text-accent" : "text-ink-muted group-hover:text-accent"
        )} 
      />
      <h3 className="text-lg font-semibold text-ink mb-2">Upload Screenshot</h3>
      <p className="text-sm text-ink-muted mb-6 text-center">
        Drag and drop your Minecraft screenshot here<br />
        or click to browse (PNG/JPG, max 15MB)
      </p>
      
      <input
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleFileInput}
        className="hidden"
        id="file-upload"
      />
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Button 
          variant="primary"
          onClick={() => document.getElementById("file-upload")?.click()}
        >
          Choose File
        </Button>
        <Button variant="ghost">
          Try a Sample
        </Button>
      </div>
    </div>
  );
}
