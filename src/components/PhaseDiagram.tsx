export function PhaseDiagram() {
  const phases = [
    { slug: 'planning', label: 'Planning', color: 'text-[#a78bfa]' }, // pastel purple
    { slug: 'implementation', label: 'Implementation', color: 'text-[#60a5fa]' }, // pastel blue
    { slug: 'closing', label: 'Closing', color: 'text-[#34d399]' }, // pastel green
  ];

  return (
    <div className="mb-12">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
        {phases.map((phase, index) => (
          <div key={phase.slug} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white border-2 border-[#e2e8f0] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                <span className={`text-lg md:text-xl font-bold ${phase.color}`}>
                  {index + 1}
                </span>
              </div>
              <span className={`mt-3 text-base md:text-lg font-semibold ${phase.color}`}>
                {phase.label}
              </span>
            </div>
            {index < phases.length - 1 && (
              <div className="hidden md:block mx-4">
                <svg
                  className="w-8 h-8 text-[#cbd5e1]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

