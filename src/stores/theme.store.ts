export const prerender = true;

import { writable, get } from 'svelte/store';
import { getLocalStorageItem, setLocalStorageItem } from '$utils/local-storage';

export type Theme = "light" | "dark";

export let isThemeReady = false;
const savedTheme = getLocalStorageItem<Theme>('theme', 'light');
export const theme = writable<Theme>(savedTheme);
isThemeReady = true;

export function setTheme(newTheme: Theme) {
    theme.set(newTheme);
    setLocalStorageItem('theme', newTheme);
}

export function getTheme(): Theme {
    return get(theme);
}
