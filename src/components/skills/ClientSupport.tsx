import type { ClientSupport as ClientSupportType } from "@/lib/types";

interface ClientSupportProps {
  clients: ClientSupportType[];
}

export function ClientSupport({ clients }: ClientSupportProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {clients.map((c) => (
        <div
          key={c.client}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5"
        >
          {c.compatible ? (
            <svg className="h-4 w-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-4 w-4 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          <span className="text-sm font-medium text-text capitalize">{c.client}</span>
          {c.adapter && (
            <span className="text-xs text-text-tertiary">({c.adapter})</span>
          )}
        </div>
      ))}
    </div>
  );
}
