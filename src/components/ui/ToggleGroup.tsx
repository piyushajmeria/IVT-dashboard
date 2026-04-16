import { cn } from '../../lib/utils'

interface ToggleGroupProps {
  options: string[]
  selected: string
  onChange: (value: string) => void
}

export function ToggleGroup({ options, selected, onChange }: ToggleGroupProps) {
  return (
    <div className="inline-flex rounded-lg bg-surface-elevated p-1 gap-0.5">
      {options.map((option) => (
        <button
          key={option}
          className={cn(
            'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
            option === selected
              ? 'bg-accent-blue text-white shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          )}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
