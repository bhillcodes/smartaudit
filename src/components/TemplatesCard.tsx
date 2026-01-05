import { Card } from './Card';

interface TemplateLink {
  title: string;
  url?: string;
}

interface TemplatesCardProps {
  links?: TemplateLink[];
  className?: string;
}

export function TemplatesCard({ links, className }: TemplatesCardProps) {
  return (
    <Card className={className}>
      <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Templates & Links</h3>
      {!links || links.length === 0 ? (
        <p className="text-sm text-[#4a5568]">No templates linked yet</p>
      ) : (
        <ul className="space-y-3">
          {links.map((link, index) => (
            <li key={index}>
              {link.url ? (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 text-sm text-[#2563eb] hover:text-[#1d4ed8] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
                >
                  <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  <span className="flex-1">{link.title}</span>
                </a>
              ) : (
                <span className="text-sm text-[#4a5568]">{link.title}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

