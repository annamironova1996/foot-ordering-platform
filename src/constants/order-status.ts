export const statusStyles: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    preparing: 'bg-blue-100 text-blue-700',
    'out-for-delivery': 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
};

export const statusLabels: Record<string, string> = {
    pending: 'Ожидает',
    preparing: 'Готовится',
    'out-for-delivery': 'В пути',
    delivered: 'Доставлен',
};