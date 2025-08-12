export function formatTanggalID(date: Date | string | number): string {
    const d = new Date(date);
    if (Number.isNaN(d.getTime()))
        throw new TypeError('formatTanggalID: invalid date');
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(d);  
}