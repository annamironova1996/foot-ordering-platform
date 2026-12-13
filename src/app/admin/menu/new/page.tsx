'use client';

import Image from 'next/image';
import { ChangeEvent, useState } from 'react';
import { FiImage, FiTrash2, FiUploadCloud } from 'react-icons/fi';

const restaurants = ['Фреш Боул', 'Паста Корнер', 'Голден Вок', 'Сладкие соблазны'];

const categories = [
    'Завтраки',
    'Десерты',
    'Мороженое',
    'Лапша',
    'Паста',
    'Пицца',
    'Роллы',
    'Овощи',
];

export default function AddMenuItem() {
    const [image, setImage] = useState<string | null>(null);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const imageUrl = URL.createObjectURL(file);

        setImage(imageUrl);

        e.target.value = '';
    };

    const removeImage = () => {
        if (image) {
            URL.revokeObjectURL(image);
        }

        setImage(null);
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!image) {
            alert('Пожалуйста, загрузите изображение блюда.');
            return;
        }

        // Здесь будет логика добавления блюда
    };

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
                            type="text"
                            placeholder="Например, паста Альфредо со сливочным соусом"
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">Ресторан</label>

                        <select
                            defaultValue=""
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="" disabled>
                                Выберите ресторан
                            </option>

                            {restaurants.map((restaurant) => (
                                <option key={restaurant} value={restaurant}>
                                    {restaurant}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-text">
                            Категория
                        </label>

                        <select
                            defaultValue=""
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="" disabled>
                                Выберите категорию
                            </option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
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
                            defaultValue="available"
                            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
                        >
                            <option value="available">В наличии</option>

                            <option value="unavailable">Нет в наличии</option>
                        </select>

                        <p className="mt-1.5 text-xs text-muted">
                            Отметьте блюдо как недоступное, если в данный момент его нельзя заказать
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-text">Описание</label>

                        <textarea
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
                        className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
                    >
                        Добавить блюдо
                    </button>
                </div>
            </form>
        </div>
    );
}
