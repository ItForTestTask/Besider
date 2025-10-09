// Файл со вспомогательными функциями по типу форматирования, масок и т.д. Он понадобился только для одной функции :(

export const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;

    const words = text.split(' ');
    let result = '';

    for (const word of words) {
        if ((result + word).length > maxLength) break;
        result += (result ? ' ' : '') + word;
    }

    return result + ' ...';
};