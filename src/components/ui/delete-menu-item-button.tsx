'use client';

import { deleteMenuItem } from '@/server-actions/menu/delete-menu-item';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';

type DeleteMenuItemButtonProps = {
    menuItemId: string;
    menuItemName: string;
};

export function DeleteMenuItemButton({ menuItemId, menuItemName }: DeleteMenuItemButtonProps) {
    const router = useRouter();

    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        const confirmed = window.confirm(`Вы действительно хотите удалить ${menuItemName}?`);

        if (!confirmed) return;

        setIsDeleting(true);

        try {
            const result = await deleteMenuItem(menuItemId);

            if (!result.success) {
                throw new Error(result.error || 'Неудачная попытка удаления блюда!');
            }

            toast.success('Блюдо успешно удалено!');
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-error hover:text-error"
        >
            <FiTrash2 size={16} />
        </button>
    );
}
