'use client';

import { menuCategories } from '@/constants/menu-categories';
import { getRestaurantOptions } from '@/server-actions/restaurants/get-restaurant-options';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiImage, FiTrash2, FiUploadCloud } from 'react-icons/fi';

export default function AddMenuItem() {
    const router = useRouter();
    const [image, setImage] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<null | File>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [restaurants, setRestaurants] = useState<{ id: string; name: string }[]>([]);

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }
        if (image) {
            URL.revokeObjectURL(image);
        }

        setImageFile(file);
        setImage(URL.createObjectURL(file));
    };

    const removeImage = () => {
        if (image) {
            URL.revokeObjectURL(image);
        }
        setImage(null);
        setImageFile(null);
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!imageFile) {
            toast.error('Пожалуйста, загрузите изображение блюда.');
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData(e.currentTarget);

            formData.append('image', imageFile);

            const response = await fetch('/api/menu-item', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Неудачная попытка при создании блюда');
            }

            toast.success('Новое блюдо успешно добавлено!');
            router.push('/admin/menu');
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Что-то пошло не так! Попробуйте снова!'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        const fetchRestaurans = async () => {
            const result = await getRestaurantOptions();

            if (!result.success) {
                toast.error(result.error as string);
                return;
            }

            setRestaurants(result.restaurants);
        };

        fetchRestaurans();
    }, []);

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-text">Добавить блюдо</h1>

                <p className="mt-1 text-sm text-muted">Добавьте новое блюдо в меню ресторана</p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-4xl rounded-xl border border-border bg-card p-5 sm:p-6 lg:p-8"
            >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-text">
                            Название блюда
                        </label>

                        <input
                            name="name"
                            type="text"
                            placeholder="Например, паста Альфредо со сливочным соусом"
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">Ресторан</label>

                        <select
                            name="restaurantId"
                            defaultValue=""
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="" disabled>
                                Выберите ресторан
                            </option>

                            {restaurants.map((restaurant) => (
                                <option key={restaurant.id} value={restaurant.id}>
                                    {restaurant.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">
                            Категория
                        </label>

                        <select
                            name="category"
                            defaultValue=""
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="" disabled>
                                Выберите категорию
                            </option>

                            {menuCategories.map((category) => (
                                <option key={category.slug} value={category.slug}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">Цена</label>

                        <div className="flex overflow-hidden rounded-lg border border-border focus-within:border-primary">
                            <span className="flex items-center bg-background px-4 text-sm text-muted">
                                ₽
                            </span>

                            <input
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                className="w-full bg-white px-3 py-3 text-sm outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">Наличие</label>

                        <select
                            name="available"
                            defaultValue="available"
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="true">В наличии</option>

                            <option value="false">Нет в наличии</option>
                        </select>

                        <p className="mt-1.5 text-xs text-muted">
                            Отметьте блюдо как недоступное, если в данный момент его нельзя заказать
                        </p>
                    </div>

                    <div className='md:col-span-2'>
                        <label className="mb-2 block text-sm font-medium text-text">
                            Популярное блюдо
                        </label>

                        <select
                            name="topDish"
                            defaultValue="topDish"
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="true">Да</option>

                            <option value="false">Нет</option>
                        </select>

                        <p className="mt-1.5 text-xs text-muted">
                            Отметьте это блюдо как популярное, чтобы выделить его среди остальных.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-text">Описание</label>

                        <textarea
                            name="description"
                            rows={5}
                            placeholder="Кратко опишите блюдо..."
                            className="w-full resize-none rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <div className="mb-3">
                            <label className="block text-sm font-medium text-text">
                                Изображение блюда
                            </label>

                            <p className="mt-1 text-xs text-muted">
                                Загрузите изображение этого блюда
                            </p>
                        </div>

                        {image ? (
                            <div className="relative aspect-video w-full max-w-md overflow-hidden rounded-xl border border-border bg-background">
                                <Image
                                    src={image}
                                    alt="Предпросмотр блюда"
                                    fill
                                    className="object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-error shadow-sm transition hover:bg-error hover:text-white"
                                    aria-label="Удалить изображение"
                                >
                                    <FiTrash2 size={16} />
                                </button>
                            </div>
                        ) : (
                            <label className="flex aspect-video w-full max-w-md cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background transition hover:border-primary hover:bg-[#FFF1E8]">
                                <FiUploadCloud size={32} className="text-primary" />

                                <span className="mt-2 text-sm font-medium text-text">
                                    Загрузить изображение
                                </span>

                                <span className="mt-1 text-xs text-muted">PNG, JPG или WEBP</span>

                                <input
                                    name="image"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        )}

                        {!image && (
                            <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                                <FiImage size={15} />

                                <span>Необходимо загрузить одно изображение</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
                    >
                        {isSubmitting ? 'Добавление блюда...' : 'Добавить блюдо'}
                    </button>
                </div>
            </form>
        </div>
    );
}
