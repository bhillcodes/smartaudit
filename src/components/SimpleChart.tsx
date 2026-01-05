'use client';

interface ChartDataPoint {
  label: string;
  value: number;
}

interface SimpleChartProps {
  data: ChartDataPoint[];
  height?: number;
  color?: string;
  showGrid?: boolean;
}

export function SimpleChart({
  data,
  height = 200,
  color = '#2563eb',
  showGrid = true,
}: SimpleChartProps) {
  if (!data || data.length === 0) {
    return <div className="text-[#4a5568] text-sm">No data available</div>;
  }

  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue || 1;
  const padding = 40;
  const chartWidth = 600;
  const chartHeight = height;
  const barWidth = (chartWidth - padding * 2) / data.length - 10;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        width={chartWidth}
        height={chartHeight + 60}
        className="w-full h-auto"
        viewBox={`0 0 ${chartWidth} ${chartHeight + 60}`}
      >
        {/* Grid lines */}
        {showGrid &&
          [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padding + ratio * chartHeight;
            const value = maxValue - ratio * range;
            return (
              <g key={ratio}>
                <line
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={padding - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#718096"
                >
                  ${Math.round(value).toLocaleString()}
                </text>
              </g>
            );
          })}

        {/* Bars */}
        {data.map((point, index) => {
          const barHeight = (point.value / maxValue) * chartHeight;
          const x = padding + index * (barWidth + 10);
          const y = padding + chartHeight - barHeight;

          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx="4"
                className="hover:opacity-80 transition-opacity"
              />
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="10"
                fill="#4a5568"
                fontWeight="500"
              >
                ${point.value.toLocaleString()}
              </text>
              <text
                x={x + barWidth / 2}
                y={chartHeight + padding + 20}
                textAnchor="middle"
                fontSize="11"
                fill="#4a5568"
              >
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface StackedBarChartProps {
  data: Array<{
    label: string;
    starter: number;
    professional: number;
  }>;
  height?: number;
}

export function StackedBarChart({ data, height = 200 }: StackedBarChartProps) {
  if (!data || data.length === 0) {
    return <div className="text-[#4a5568] text-sm">No data available</div>;
  }

  const maxTotal = Math.max(
    ...data.map((d) => d.starter + d.professional)
  );
  const padding = 40;
  const chartWidth = 600;
  const chartHeight = height;
  const barWidth = (chartWidth - padding * 2) / data.length - 10;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        width={chartWidth}
        height={chartHeight + 60}
        className="w-full h-auto"
        viewBox={`0 0 ${chartWidth} ${chartHeight + 60}`}
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padding + ratio * chartHeight;
          const value = Math.round(maxTotal * ratio);
          return (
            <g key={ratio}>
              <line
                x1={padding}
                y1={y}
                x2={chartWidth - padding}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x={padding - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#718096"
              >
                {value}
              </text>
            </g>
          );
        })}

        {/* Stacked bars */}
        {data.map((point, index) => {
          const total = point.starter + point.professional;
          const starterHeight = (point.starter / maxTotal) * chartHeight;
          const professionalHeight = (point.professional / maxTotal) * chartHeight;
          const x = padding + index * (barWidth + 10);
          const starterY = padding + chartHeight - starterHeight - professionalHeight;
          const professionalY = padding + chartHeight - professionalHeight;

          return (
            <g key={index}>
              {/* Starter bar (bottom) */}
              <rect
                x={x}
                y={starterY}
                width={barWidth}
                height={starterHeight}
                fill="#dbeafe"
                rx="4"
                className="hover:opacity-80 transition-opacity"
              />
              {/* Professional bar (top) */}
              <rect
                x={x}
                y={professionalY}
                width={barWidth}
                height={professionalHeight}
                fill="#2563eb"
                rx="4"
                className="hover:opacity-80 transition-opacity"
              />
              <text
                x={x + barWidth / 2}
                y={chartHeight + padding + 20}
                textAnchor="middle"
                fontSize="11"
                fill="#4a5568"
              >
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#dbeafe]"></div>
          <span className="text-sm text-[#4a5568]">Starter</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#2563eb]"></div>
          <span className="text-sm text-[#4a5568]">Professional</span>
        </div>
      </div>
    </div>
  );
}

