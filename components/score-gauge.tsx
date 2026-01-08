"use client"

interface ScoreGaugeProps {
  score: number
  size?: "sm" | "md" | "lg"
}

export function ScoreGauge({ score, size = "md" }: ScoreGaugeProps) {
  const getColor = () => {
    if (score >= 70) return "#22c55e"
    if (score >= 50) return "#eab308"
    return "#ef4444"
  }

  const getLabel = () => {
    if (score >= 80) return "Excellent"
    if (score >= 70) return "Good"
    if (score >= 60) return "Fair"
    if (score >= 50) return "Poor"
    return "Very Poor"
  }

  const sizeConfig = {
    sm: { width: 80, strokeWidth: 6, fontSize: 16 },
    md: { width: 120, strokeWidth: 8, fontSize: 24 },
    lg: { width: 160, strokeWidth: 10, fontSize: 32 },
  }

  const config = sizeConfig[size]
  const radius = (config.width - config.strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const progress = (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        <svg className="rotate-[-90deg]" width={config.width} height={config.width}>
          <circle
            className="text-muted"
            strokeWidth={config.strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={config.width / 2}
            cy={config.width / 2}
          />
          <circle
            strokeWidth={config.strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            stroke={getColor()}
            fill="transparent"
            r={radius}
            cx={config.width / 2}
            cy={config.width / 2}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-bold" style={{ fontSize: config.fontSize, color: getColor() }}>
            {score}
          </span>
        </div>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{getLabel()}</span>
    </div>
  )
}
