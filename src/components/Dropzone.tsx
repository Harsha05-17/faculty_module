import React, { useRef } from "react";

interface DropzoneProps {
  onFile: (file: File) => void;
  label?: string;
}

export default function Dropzone({ onFile, label = "Upload CV" }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      className="border-2 border-dashed border-[#2563eb] rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[#f7f9fb] transition-colors"
      onClick={() => inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      tabIndex={0}
      aria-label={label}
    >
      <span className="text-gray-500 mb-2">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={e => {
          if (e.target.files && e.target.files[0]) {
            onFile(e.target.files[0]);
          }
        }}
      />
      <span className="text-xs text-gray-400">Drag & drop or click to upload (PDF/DOC)</span>
    </div>
  );
}
