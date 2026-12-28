import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  inverted?: boolean;
}

export function Breadcrumbs({ items, inverted = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          inverted ? "text-white/80" : "text-muted"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex items-center gap-1 rounded py-0.5 transition ${
              inverted ? "hover:text-accent" : "hover:text-primary"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={`h-3.5 w-3.5 ${inverted ? "text-white/50" : "text-muted/60"}`}
                aria-hidden="true"
              />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`rounded py-0.5 transition ${
                    inverted ? "hover:text-accent" : "hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={inverted ? "font-medium text-white" : "font-medium text-primary"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
