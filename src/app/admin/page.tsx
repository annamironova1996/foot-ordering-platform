import { FiBox, FiShoppingBag, FiHome } from 'react-icons/fi';

const stats = [
    {
        title: 'Всего ресторанов',
        value: '48',
        icon: FiHome,
    },
    {
        title: 'Всего заказов',
        value: '3,642',
        icon: FiShoppingBag,
    },
    {
        title: 'Всего блюд в меню',
        value: '286',
        icon: FiBox,
    },
];

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-text sm:text-3xl">
                    Панель администратора
                </h1>

                <p className="mt-1 text-sm text-muted">
                    С возвращением! Здесь представлена актуальная информация о работе вашей
                    платформы заказа еды
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF1E8] text-primary">
                                <Icon size={22} />
                            </div>

                            <div className="mt-5">
                                <p className="text-sm text-muted">{stat.title}</p>

                                <h2 className="mt-1 text-2xl font-semibold text-text">
                                    {stat.value}
                                </h2>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
