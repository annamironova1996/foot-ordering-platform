'use client';

import { statusLabels } from '@/constants/order-status';
import { updateOrderStatus } from '@/server-actions/orders/update-order-status';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaClock } from 'react-icons/fa';

type OrderStatusProps = {
    orderNumber: string;
    currentStatus: string;
};

export function OrderStatus({ orderNumber, currentStatus }: OrderStatusProps) {
    const router = useRouter();

    const [status, setStatus] = useState(currentStatus);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleUpdateStatus = async () => {
        setIsUpdating(true);

        const result = await updateOrderStatus(orderNumber, status);

        if (!result.success) {
            toast.error(result.error as string);
            setIsUpdating(false);
            return;
        }

        toast.success(result.message as string);
        setIsUpdating(false);
        router.refresh();
    };
    return (
        <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
                <h2 className="font-semibold text-text">Статус заказа</h2>
            </div>

            <div className="p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1E8] text-primary">
                        {currentStatus === 'delivered' ? (
                            <FaCheckCircle size={16} />
                        ) : (
                            <FaClock size={16} />
                        )}
                    </div>

                    <div>
                        <p className="text-sm font-medium text-text">
                            {statusLabels[currentStatus]}
                        </p>

                        <p className="text-xs text-muted">Текущий статус заказа</p>
                    </div>
                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    disabled={isUpdating}
                    className="mt-5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
                >
                    <option value="pending">Ожидает подтверждения</option>
                    <option value="preparing">Готовится</option>
                    <option value="out-for-delivery">В пути</option>
                    <option value="delivered">Доставлен</option>
                </select>

                <button
                    type="button"
                    disabled={isUpdating}
                    onClick={handleUpdateStatus}
                    className="mt-3 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                >
                    {isUpdating ? 'Обновление статуса...' : 'Обновить статус'}
                </button>
            </div>
        </div>
    );
}
