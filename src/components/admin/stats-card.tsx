import type { IconType } from 'react-icons';

type StatsCardProps = {
    title: string;
    value: number;
    Icon: IconType;
};

export function StatsCard({ title, value, Icon }: StatsCardProps) {
    return (
        <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF1E8] text-primary">
                <Icon size={22} />
            </div>

            <div className="mt-5">
                <p className="text-sm text-muted">{title}</p>

                <h2 className="mt-1 text-2xl font-semibold text-text">{value}</h2>
            </div>
        </div>
    );
}
