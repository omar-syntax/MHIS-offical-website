import Link from "next/link";

export type BreadcrumbItem = {
  readonly label: string;
  readonly href?: string;
};

type BreadcrumbNavigationProps = {
  readonly items: readonly BreadcrumbItem[];
};

export function BreadcrumbNavigation({ items }: BreadcrumbNavigationProps) {
  const hasHierarchy = items.length >= 2;
  return (
    <div className={`header-breadcrumb ${hasHierarchy ? "" : "nav-hide"}`} data-updated={hasHierarchy ? "" : undefined}>
      <div className="breadcrumb">
        <nav aria-label="Breadcrumbs">
          <ul className="breadcrumb__list">
            {items.map((item, index) => {
              const current = index === items.length - 1 || !item.href;

              return (
                <li
                  key={`${item.label}-${index}`}
                  aria-current={current ? "location" : undefined}
                  className={`breadcrumb__item ${current ? "breadcrumb__item--current" : ""}`}
                >
                  {current ? (
                    <span>{item.label}</span>
                  ) : (
                    <Link href={item.href ?? "#"} className="breadcrumb__link">
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
