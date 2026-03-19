const API_BASE = '/api';

export async function apiFetch(path, options = {}) {
    const token = localStorage.getItem('token');
    const headers = { ...options.headers };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Error en la solicitud');
    }

    return data;
}

export function formatPrice(cents, currency = 'mxn') {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: currency.toUpperCase(),
    }).format(cents / 100);
}
