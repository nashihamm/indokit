export function isValidNIK(nik:string): boolean {
    if (typeof nik !== 'string')
        return false;
    return /^[0-9]{16}$/.test(nik);
}