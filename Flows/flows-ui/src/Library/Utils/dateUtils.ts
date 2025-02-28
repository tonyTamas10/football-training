export const getDate = (date: Date): Date => {
    date.setHours(0, 0, 0, 0);
    return date;
};

export const onFormatDate = (date?: Date): string => {
    if (!date) {
        return "";
    }

    const day: number = date.getDate();
    const month: number = date.getMonth() + 1;
    const year: number = date.getFullYear() % 100;

    return `${day}/${month}/${year}`;
};

export const isSameDate = (first: Date, second: Date): boolean => {
    return first.getFullYear() === second.getFullYear() &&
        first.getMonth() === second.getMonth() &&
        first.getDate() === second.getDate();
};