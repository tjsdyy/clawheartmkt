interface WorkflowDiagramProps {
  steps: string[];
}

export function WorkflowDiagram({ steps }: WorkflowDiagramProps) {
  if (steps.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className="rounded-lg border border-border bg-bg-secondary px-3 py-1.5">
            <span className="text-sm font-medium text-text">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <svg className="h-4 w-4 text-text-tertiary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
