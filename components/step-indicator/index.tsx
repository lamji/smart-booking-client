import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  steps: Array<{
    title: string;
    description: string;
  }>;
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="flex justify-between relative">
        {/* Background line */}
        <div className="absolute top-4 left-0 right-0 h-[1px] bg-gray-200" />
        
        {/* Progress line */}
        <div 
          className="absolute top-4 left-0 h-[1px] bg-emerald-600 transition-all duration-300" 
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />
        
        {/* Steps */}
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center relative">
            {/* Circle */}
            <div 
              className={`rounded-full w-8 h-8 flex items-center justify-center ${index <= currentStep ? 'bg-emerald-600 text-white' : 'bg-gray-200'} z-10`}
            >
              {index < currentStep ? (
                <Check className="w-4 h-4" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            
            {/* Labels */}
            <div className="text-xs mt-2 text-center">
              <div className={index === currentStep ? 'font-medium text-emerald-600' : 'text-gray-500'}>
                {step.title}
              </div>
              <div className="text-gray-400">{step.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
