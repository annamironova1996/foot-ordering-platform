import Image from 'next/image';
import { PaginationComponent } from '@/components/common/pagination-component';
import { DeleteMenuItemButton } from '@/components/ui/delete-menu-item-button';
import { menuCategories } from '@/constants/menu-categories';
import { getMenuItems } from '@/server-actions/menu/get-menu-items';

type MenuComponentProps = {
    currentPage: number;
};

export async function MenuComponent({ currentPage }: MenuComponentProps) {
    const result = await getMenuItems(currentPage);

    const menuItems = result.success ? result.menuItems : [];
    const pagination = result.pagination;
    return (
        <>
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <h2 className="font-semibold text-text">Все блюда</h2>
                </div>

                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-max text-sm">
                        <thead>
                            <tr className="border-b border-border bg-background text-left text-muted">
                                <th className="whitespace-nowrap px-5 py-3 font-medium">Блюдо</th>

                                <th className="whitespace-nowrap px-5 py-3 font-medium">
                                    Ресторан
                                </th>

                                <th className="whitespace-nowrap px-5 py-3 font-medium">
                                    Категория
                                </th>

                                <th className="whitespace-nowrap px-5 py-3 font-medium">Цена</th>

                                <th className="whitespace-nowrap px-5 py-3 font-medium">Наличие</th>

                                <th className="whitespace-nowrap px-5 py-3 text-right font-medium">
                                    Действия
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {menuItems.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b border-border last:border-0 hover:bg-background/60"
                                >
                                    <td className="whitespace-nowrap px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-background">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>

                                            <span className="font-medium text-text">
                                                {item.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-muted">
                                        {item.restaurant}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-muted">
                                        {
                                            menuCategories.find(
                                                (category) => category.slug === item.category
                                            )?.name
                                        }
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 font-medium text-text">
                                        {item.price.toLocaleString('ru-RU', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}{' '}
                                        ₽
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <span
                                            className={
                                                item.available
                                                    ? 'font-medium text-success'
                                                    : 'font-medium text-error'
                                            }
                                        >
                                            {item.available ? 'В наличии' : 'Нет в наличии'}
                                        </span>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <DeleteMenuItemButton
                                                menuItemId={item.id}
                                                menuItemName={item.name}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="divide-y divide-border md:hidden">
                    {menuItems.map((item) => (
                        <div key={item.id} className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-background">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-medium text-text">{item.name}</h3>

                                    <p className="mt-1 text-sm text-muted">{item.restaurant}</p>

                                    <p className="mt-0.5 text-sm text-muted">
                                        {' '}
                                        {
                                            menuCategories.find(
                                                (category) => category.slug === item.category
                                            )?.name
                                        }
                                    </p>

                                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                                        <span className="font-medium text-primary">
                                            {item.price.toLocaleString('ru-RU', {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}{' '}
                                            ₽
                                        </span>

                                        <span
                                            className={
                                                item.available ? 'text-success' : 'text-error'
                                            }
                                        >
                                            {item.available ? 'В наличии' : 'Нет в наличии'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-3">
                                <DeleteMenuItemButton
                                    menuItemId={item.id}
                                    menuItemName={item.name}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <PaginationComponent
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                linkUrl="/admin/menu"
            />
        </>
    );
}
