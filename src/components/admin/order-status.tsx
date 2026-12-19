'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { statusLabels } from '@/constants/order-status';
import { updateOrderStatus } from '@/server-actions/orders/update-order-status';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaClock } from 'react-icons/fa';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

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

                <Select
                    value={status}
                    onValueChange={(value) => {
                        if (value !== null) {
                            setStatus(value);
                        }
                    }}
                    disabled={isUpdating}
                    items={[
                        { value: 'pending', label: 'Ожидает подтверждения' },
                        { value: 'preparing', label: 'Готовится' },
                        { value: 'out-for-delivery', label: 'В пути' },
                        { value: 'delivered', label: 'Доставлен' },
                    ]}
                >
                    <SelectTrigger className="mt-5 h-12 w-full rounded-lg border-border bg-white px-4 text-sm shadow-none focus:ring-primary">
                        <SelectValue placeholder="Выберите статус" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="pending">Ожидает подтверждения</SelectItem>
                        <SelectItem value="preparing">Готовится</SelectItem>
                        <SelectItem value="out-for-delivery">В пути</SelectItem>
                        <SelectItem value="delivered">Доставлен</SelectItem>
                    </SelectContent>
                </Select>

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
