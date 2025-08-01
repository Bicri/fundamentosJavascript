
export const timeZone = "es-MX";

export const dateToString = (fecha) => fecha.toLocaleDateString(timeZone, { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" })

export function insertStorage(key, value) {
    localStorage.setItem(key, value)
}

export function getStorage(key) {
    return localStorage.getItem(key)
}

export const clearStorage = () => localStorage.clear();