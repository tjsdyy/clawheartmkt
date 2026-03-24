"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";

interface RunDemoButtonProps {
  skillId: string;
  skillName: string;
  labels: {
    button: string;
    title: string;
    running: string;
    success: string;
    output: string;
    disclaimer: string;
  };
}

export function RunDemoButton({
  skillId,
  labels,
}: RunDemoButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:text-text hover:bg-bg-secondary transition-colors"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {labels.button}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={labels.title}>
        <div className="space-y-4">
          <div className="rounded-lg bg-bg-tertiary p-4 font-mono text-sm">
            <p className="text-text-tertiary">$ claw run {skillId}</p>
            <p className="mt-2 text-text-secondary">
              {labels.running}
            </p>
            <p className="mt-1 text-success">
              ✓ {labels.success}
            </p>
            <p className="mt-1 text-text-tertiary">
              {labels.output}
            </p>
          </div>
          <p className="text-sm text-text-secondary">
            {labels.disclaimer}
          </p>
        </div>
      </Modal>
    </>
  );
}
