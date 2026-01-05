import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center space-x-2 text-sm" role="list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li key={index} className="flex items-center" role="listitem">
              {index > 0 && (
                <span className="text-[#718096] mx-2" aria-hidden="true">
                  /
                </span>
              )}
              {isLast ? (
                <span
                  className="text-[#1a1f2e] font-medium"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className="text-[#4a5568] hover:text-[#2563eb] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#4a5568]">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

