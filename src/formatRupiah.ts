export function formatRupiah(angka: number): string {
    if (Number.isNaN(Number(angka))) 
        throw new TypeError('formatRupiah: angka must be a number');
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(angka); 
}

