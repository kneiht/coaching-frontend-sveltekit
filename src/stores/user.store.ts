export const prerender = true;

import { writable, get } from 'svelte/store';
import { getLocalStorageItem, setLocalStorageItem } from '$utils/local-storage';
import type { User } from '$domain/user/user.interface';

export let isUserReady = false;
const savedUser = getLocalStorageItem<User>('user', null);
export const user = writable<User>(savedUser);
isUserReady = true;

export function getUser(): User {
    return get(user);
}

// Helpers
export function setUser(newUser: User) {
    console.log('setUser', newUser);
    user.set(newUser);
    setLocalStorageItem('user', newUser);
}

export function resetUser() {
    user.set(null);
    setLocalStorageItem('user', null);
}
