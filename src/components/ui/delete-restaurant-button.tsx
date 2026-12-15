'use client';

import { deleteRestaurant } from '@/server-actions/restaurants/delete-restaurant';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';

type DeleteRestaurantButtonProps = {
    restaurantId: string;
    restaurantName: string;
};

export function DeleteRestaurantButton({
    restaurantId,
    restaurantName,
}: DeleteRestaurantButtonProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        const confirmed = window.confirm(`Вы действительно хотите удалить ${restaurantName}?`);

        if (!confirmed) return;

        setIsDeleting(true);
        try {
            const result = await deleteRestaurant(restaurantId);

            if (!result.success) {
                toast.success(result.message);
                return;
            }

            toast.success(result.message);
            router.refresh();
        } catch (error) {
            console.error(error);
            toast.error('Что-то пошло не так! Попробуйте снова!');
        } finally {
            setIsDeleting(false);
        }
    };
    return (
        <button
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-red-50 hover:text-error"
        >
            <FiTrash2 size={14} />
        </button>
    );
}
