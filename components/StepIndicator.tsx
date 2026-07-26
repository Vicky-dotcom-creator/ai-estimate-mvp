interface StepIndicatorProps {
  steps: string[];
  currentStep: number; // 1-indexed
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs text-ink-500">
        <span>
          步驟 {currentStep} / {steps.length}
        </span>
        <span className="font-medium text-ink-700">{steps[currentStep - 1]}</span>
      </div>
      <div className="flex gap-1.5">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < currentStep ? "bg-primary-600" : "bg-ink-100"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
