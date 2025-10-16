import { browser } from '$app/environment';

// Helper functions for cookie management
export function setCookie(name: string, value: string, maxAgeSeconds: number) {
    if (!browser) return;
    document.cookie = `${name}=${value}; path=/; max-age=${maxAgeSeconds}; secure; samesite=strict`;
}

export function getCookie(name: string): string | null {
    if (!browser) return null;
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
}

export function deleteCookie(name: string) {
    if (!browser) return;
    document.cookie = `${name}=; path=/; max-age=0; secure; samesite=strict`;
}