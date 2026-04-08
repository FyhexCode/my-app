import { jwtDecode } from 'jwt-decode';

export function setToken(token) {
    if (typeof window !== 'undefined') localStorage.setItem('access_token', token);
}

export function getToken() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('access_token');
}

export function removeToken() {
    if (typeof window !== 'undefined') localStorage.removeItem('access_token');
}

export function readToken() {
    if (typeof window === 'undefined') return null;
    try {
        const token = localStorage.getItem('access_token');
        return token ? jwtDecode(token) : null;
    } catch (err) {
        return null;
    }
}

export function isAuthenticated() {
    const token = readToken();
    if (token) {
        if (!token.exp) return true;
        const d = new Date();
        return token.exp > d.getTime() / 1000;
    }
    return false;
}

export async function authenticateUser(user, password) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/login`, {
        method: 'POST',
        body: JSON.stringify({ userName: user, password: password }),
        headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    if (res.status === 200) {
        setToken(data.token);
        return true;
    } else {
        throw new Error(data.message);
    }
}

export async function registerUser(user, password, password2) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/register`, {
        method: 'POST',
        body: JSON.stringify({ userName: user, password: password, password2: password2 }),
        headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    if (res.status === 200) {
        return true;
    } else {
        throw new Error(data.message);
    }
}
