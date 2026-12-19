'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useState } from 'react';
import { FaArrowLeft, FaImage, FaTrash, FaUpload } from 'react-icons/fa';
import toast from 'react-hot-toast';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cuisines } from '@/constants/cuisines';
import { finalizePrice, formatPrice } from '@/services/format-price';

export default function NewRestaurantPage() {
    const router = useRouter();
    const [deliveryFee, setDeliveryFee] = useState('');
    const [image, setImage] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setImageFile(file);
        setImage(URL.createObjectURL(file));
    };

    const removeImage = () => {
        setImage(null);
        setImageFile(null);
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!imageFile) {
            toast.error('Изображение ресторана является обязательным полем!');
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData(e.currentTarget);

            formData.set('image', imageFile);

            const normalizedDeliveryFee = deliveryFee.replace(/\s/g, '').replace(',', '.');

            const [integerPart, decimalPart = ''] = normalizedDeliveryFee.split('.');

            const formattedDeliveryFee = `${integerPart || '0'}.${decimalPart
                .padEnd(2, '0')
                .slice(0, 2)}`;

            formData.set('deliveryFee', formattedDeliveryFee);

            const response = await fetch('/api/restaurant', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Неудачная попытка при создании ресторана!');
            }

            toast.success('Ресторан успешно создан!');
            router.push('/admin/restaurants');
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Что-то пошло не так! Попробуйте снова!'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <Link
                    href="/admin/restaurants"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
                >
                    <FaArrowLeft size={13} />
                    Вернуться к списку ресторанов
                </Link>

                <h1 className="text-2xl font-semibold text-text sm:text-3xl">Добавить ресторан</h1>

                <p className="mt-1 text-sm text-muted">
                    Добавьте новый ресторан на вашу платформу заказа еды
                </p>
            </div>

            <form className="max-w-4xl space-y-6" onSubmit={handleSubmit}>
                <div className="rounded-xl border border-border bg-card">
                    <div className="border-b border-border px-5 py-4">
                        <h2 className="font-semibold text-text">Информация о ресторане</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label htmlFor="name" className="text-sm font-medium text-text">
                                Название ресторана
                            </label>

                            <input
                                name="name"
                                id="name"
                                type="text"
                                placeholder="Теремок"
                                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary"
                            />
                        </div>

                        <div>
                            <label htmlFor="cuisine" className="text-sm font-medium text-text  block mb-2">
                                Тип кухни
                            </label>

                            <Select name="cuisine" id="cuisine" required>
                                <SelectTrigger className="h-12 w-full rounded-lg border-border bg-white px-4 text-sm shadow-none focus:ring-primary">
                                    <SelectValue placeholder="Выберите тип кухни" />
                                </SelectTrigger>

                                <SelectContent>
                                    {cuisines.map((cuisine) => (
                                        <SelectItem key={cuisine} value={cuisine}>
                                            {cuisine}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <label htmlFor="deliveryFee" className="text-sm font-medium text-text">
                                Стоимость доставки (₽)
                            </label>

                            <input
                                name="deliveryFee"
                                id="deliveryFee"
                                type="text"
                                inputMode="decimal"
                                value={deliveryFee}
                                onChange={(e) => setDeliveryFee(formatPrice(e.target.value))}
                                onBlur={() => setDeliveryFee(finalizePrice(deliveryFee))}
                                placeholder="0,00"
                                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                            />
                        </div>

                        <div>
                            <label htmlFor="deliveryTime" className="text-sm font-medium text-text">
                                Время доставки
                            </label>

                            <input
                                name="deliveryTime"
                                id="deliveryTime"
                                type="text"
                                placeholder="15-25 минут"
                                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                            />
                        </div>

                        <div>
                            <label htmlFor="status" className="text-sm font-medium text-text block mb-2">
                                Статус ресторана
                            </label>

                            <Select
                                name="isOpen"
                                id="status"
                                defaultValue="open"
                                items={[
                                    { value: 'open', label: 'Открыто' },
                                    { value: 'closed', label: 'Закрыто' },
                                ]}
                           
                            >
                                <SelectTrigger className="h-12 w-full rounded-lg border-border bg-white px-4 text-sm shadow-none focus:ring-primary">
                                    <SelectValue />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="open">Открыто</SelectItem>
                                    <SelectItem value="closed">Закрыто</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="description" className="text-sm font-medium text-text">
                                Описание
                            </label>

                            <textarea
                                name="description"
                                id="description"
                                rows={4}
                                placeholder="Кратко опишите ресторан...."
                                className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card">
                    <div className="border-b border-border px-5 py-4">
                        <h2 className="font-semibold text-text">Адрес ресторана</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label htmlFor="street" className="text-sm font-medium text-text">
                                Улица, дом
                            </label>

                            <input
                                name="street"
                                id="street"
                                type="text"
                                placeholder="Тверская улица, 15."
                                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="city" className="text-sm font-medium text-text">
                                Город
                            </label>

                            <input
                                name="city"
                                id="city"
                                type="text"
                                placeholder="Москва"
                                className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card">
                    <div className="border-b border-border px-5 py-4">
                        <h2 className="font-semibold text-text">Изображение ресторана</h2>

                        <p className="mt-1 text-xs text-muted">
                            Загрузите одно изображение, которое будет представлять ресторан.
                        </p>
                    </div>

                    <div className="p-5">
                        {image ? (
                            <div className="relative h-64 w-full overflow-hidden rounded-lg border border-border bg-background sm:h-80">
                                <Image
                                    src={image}
                                    alt="Предпросмотр ресторана"
                                    fill
                                    className="object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-error shadow-sm transition hover:bg-red-50"
                                    aria-label="Удалить изображение"
                                >
                                    <FaTrash size={14} />
                                </button>
                            </div>
                        ) : (
                            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background text-muted transition hover:border-primary hover:bg-[#FFF1E8] hover:text-primary sm:h-80">
                                <FaUpload size={24} />

                                <span className="mt-3 text-sm font-medium">
                                    Загрузить изображение ресторана
                                </span>

                                <span className="mt-1 text-xs">PNG, JPG или WEBP</span>

                                <input
                                    name="image"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                            </label>
                        )}

                        {!image && (
                            <div className="mt-3 flex items-center gap-2 text-xs text-muted">
                                <FaImage size={13} />
                                <span>
                                    Используйте качественное изображение, которое отражает атмосферу
                                    и концепцию ресторана
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Link
                        href="/admin/restaurants"
                        className="rounded-lg border border-border bg-white px-5 py-2.5 text-center text-sm font-medium text-text transition hover:bg-background"
                    >
                        Отменить
                    </Link>

                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                    >
                        {isSubmitting ? 'Добавляем ресторан...' : 'Добавить ресторан'}
                    </button>
                </div>
            </form>
        </div>
    );
}
