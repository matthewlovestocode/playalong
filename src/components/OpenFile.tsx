"use client";

import { useState } from "react";
import Player from "./Player";

type Opened = { name: string; source: string | Blob };

export default function OpenFile() {
  const [opened, setOpened] = useState<Opened | null>(null);
  const [dragging, setDragging] = useState(false);

  async function open(file: File | undefined) {
    if (!file) return;
    // Compressed .mxl files are zip archives; plain MusicXML is text.
    const compressed = file.name.toLowerCase().endsWith(".mxl");
    setOpened({
      name: file.name,
      source: compressed ? file : await file.text(),
    });
  }

  if (opened) {
    return (
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted">{opened.name}</p>
          <button
            type="button"
            onClick={() => setOpened(null)}
            className="text-sm font-medium text-accent underline underline-offset-2"
          >
            Open a different file
          </button>
        </div>
        <Player source={opened.source} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight">Open a file</h1>
        <p className="mt-2 text-muted">
          Play along with any MusicXML score. Most notation apps can export one:
          look for “Export → MusicXML”. Your file is read in your browser and is
          never uploaded.
        </p>
      </div>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void open(event.dataTransfer.files[0]);
        }}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-12 text-center transition ${
          dragging ? "border-accent bg-white" : "border-line hover:border-accent"
        }`}
      >
        <span className="text-lg font-semibold">
          Drop a file here, or click to choose
        </span>
        <span className="text-sm text-muted">.musicxml, .xml or .mxl</span>
        <input
          type="file"
          accept=".musicxml,.xml,.mxl"
          className="sr-only"
          onChange={(event) => void open(event.target.files?.[0])}
        />
      </label>
    </div>
  );
}
