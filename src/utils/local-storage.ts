export const prerender = true;
import { browser } from '$app/environment';

/**
 * Get an item from localStorage and parse it as JSON.
 * Returns defaultValue if not found or not running in browser.
 * @param key The localStorage key
 * @param defaultValue The default value to return if key not found or error occurs
 * @returns Parsed value or defaultValue
 */
export function getLocalStorageItem<T>(key: string, defaultValue: T): T {
    if (!browser) return defaultValue;
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    try {
        return JSON.parse(item) as T;
    } catch (e) {
        console.error('Error parsing localStorage item', key, e);
        return defaultValue;
    }
}

/**
 * Stringify and set an item in localStorage.
 * Does nothing if not running in browser.
 * @param key The localStorage key
 * @param value The value to store
 */
export function setLocalStorageItem<T>(key: string, value: T): void {
    if (!browser) return;
    try {
        const item = JSON.stringify(value);
        localStorage.setItem(key, item);
    } catch (e) {
        console.error('Error setting localStorage item', key, e);
    }
}
