import type { ElementType, ComponentPropsWithoutRef } from 'react';

type SectionHeaderProps<T extends ElementType = 'h2'> = {
    title: string;
    subtitle: string;
    description?: string;
    className?: string;
    as?: T;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children'>;

export function SectionHeader<T extends ElementType = 'h2'>({
    title,
    subtitle,
    description,
    className,
    as,
}: SectionHeaderProps<T>) {
    const Tag = as || 'h2';

    const headingClassName = `
        font-bold leading-tight text-text
        ${Tag === 'h1' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}
    `;

    return (
        <div className={className}>
            <p className="mb-1 text-sm font-medium text-primary">{subtitle}</p>
            <Tag className={headingClassName}>{title}</Tag>
            {description && (
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
