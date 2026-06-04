"use client";

import { useRef, useState } from "react";

interface DropzoneProps {
  onFile: (file: File) => void;
  disabled?: boolean;
}

export default function Dropzone({ onFile, disabled = false }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function handleFiles(files: FileList | null) {
    if (disabled) return;
    const file = files?.[0];
    if (file) onFile(file);
  }

  function openPicker() {
    if (!disabled) inputRef.current?.click();
  }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      aria-label="Déposer ou choisir l'export Google Takeout (.zip)"
      onClick={openPicker}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPicker();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`flex flex-col items-center gap-4 rounded-2xl border border-dashed bg-canvas-white px-6 py-16 text-center shadow-sm transition-colors ${
        disabled
          ? "cursor-not-allowed opacity-60"
          : "cursor-pointer hover:border-action-terracotta"
      } ${dragging ? "border-action-terracotta bg-surface-frost" : "border-cloud-mist"}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".zip"
        className="hidden"
        disabled={disabled}
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="flex size-12 items-center justify-center rounded-full bg-canvas-pale text-action-terracotta">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 16V4" />
          <path d="m6 10 6-6 6 6" />
          <path d="M4 20h16" />
        </svg>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-subheading font-medium text-graphite-black">
          Glissez votre export ici
        </p>
        <p className="text-body-sm text-stone-gray">
          ou cliquez pour choisir un fichier .zip Google Takeout
        </p>
      </div>
    </div>
  );
}
