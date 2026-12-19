export const formatPrice = (value: string) => {
    const cleaned = value
        .replace(/\s/g, '')
        .replace(/\./g, ',')
        .replace(/[^\d,]/g, '');

    const separatorIndex = cleaned.indexOf(',');

    const integerPart = separatorIndex === -1 ? cleaned : cleaned.slice(0, separatorIndex);

    const decimalPart =
        separatorIndex === -1
            ? undefined
            : cleaned
                  .slice(separatorIndex + 1)
                  .replace(/,/g, '')
                  .slice(0, 2);

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    return decimalPart === undefined ? formattedInteger : `${formattedInteger},${decimalPart}`;
};

export const finalizePrice = (value: string) => {
    if (!value.trim()) return '';

    const normalized = value.replace(/\s/g, '').replace(',', '.');
    const [integerPart, decimalPart = ''] = normalized.split('.');

    const formattedInteger = (integerPart || '0').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    return `${formattedInteger},${decimalPart.padEnd(2, '0').slice(0, 2)}`;
};
