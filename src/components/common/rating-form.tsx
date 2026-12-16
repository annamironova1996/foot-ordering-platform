'use client';

import { createReview } from '@/server-actions/restaurants/create-review';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiStar } from 'react-icons/fi';

type RatingFormProps = {
    restaurantId: string;
};

export function RatingForm({ restaurantId }: RatingFormProps) {
    const router = useRouter();

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            const result = await createReview(restaurantId, rating, comment);

            if (!result.success) {
                toast.error(result.error as string);
            }

            toast.success('Вы успешно добавили новый отзыв!');
            setRating(0);
            setComment('');

            router.refresh();
        } catch (error) {
            console.error('При отправке отзыва возникла ошибка:', error);

            toast.error('Что-то пошло не так! Попробуйте снова!');
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <section className="mx-auto mt-12 max-w-7xl pt-10 md:px-16 lg:px-24 xl:px-32">
            <div className="rounded-xl border border-border bg-white sm:p-8">
                <div className="max-w-xl">
                    <p className="text-sm font-medium text-primary">
                        Поделитесь своими впечатлениями
                    </p>
                    <h2 className="mt-1 text-2xl leading-relaxed text-muted">Оставьте оценку</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                        Поделитесь впечатлениями о ресторане Tomato и расскажите другим гостям, что
                        вы о нём думаете!
                    </p>
                    <div className="mt-6 ">
                        <p className="text-sm font-medium text-text">Ваша оценка</p>
                        <div className="mt-3 flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    type="button"
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className="text-gray-300 transition hover:scale-110 hover:text-orange-500"
                                >
                                    <FiStar
                                        size={28}
                                        className={`${
                                            star <= rating
                                                ? 'fill-orange-500 text-orange-500'
                                                : 'text-gray-300'
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-6">
                        <label htmlFor="review" className="text-sm font-medium text-text">
                            Ваш отзыв
                        </label>
                        <textarea
                            id="review"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            rows={4}
                            placeholder="Поделитесь своими впечатлениями о посещении ресторана"
                            className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                    >
                        {isSubmitting ? 'Отправляем отзыв...' : 'Отправить отзыв'}
                    </button>
                </div>
            </div>
        </section>
    );
}
