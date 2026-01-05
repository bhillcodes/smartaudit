interface FigureProps {
  title: string;
  caption?: string;
  note?: string;
  className?: string;
}

export function Figure({ title, caption, note, className }: FigureProps) {
  return (
    <figure className={`my-6 ${className}`}>
      <div className="bg-[#f5f7fa] border-2 border-dashed border-[#cbd5e1] rounded-lg p-8 text-center">
        <div className="mb-4">
          <svg
            className="mx-auto h-16 w-16 text-[#cbd5e1]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h4 className="text-sm font-semibold text-[#1a1f2e] mb-2">{title}</h4>
        {caption && (
          <p className="text-xs text-[#4a5568] mb-2">{caption}</p>
        )}
        {note && (
          <p className="text-xs text-[#718096] italic">{note}</p>
        )}
      </div>
    </figure>
  );
}

