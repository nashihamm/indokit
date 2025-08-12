export function isValidPhone(phone:string):boolean {
    if (typeof phone !== 'string') return false;
    return /^(?:\+62|62|0)8[1-9][0-9]{6,9}$/.test(phone);
}