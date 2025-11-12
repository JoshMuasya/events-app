export async function apiFetch (url: string, options: RequestInit = {}) {
    const res = await fetch (url, options);

    if (res.status === 401 || res.status === 403) {
        // Try Refresh
        const refreshRes = await fetch ("/api/auth/refresh", {
            method: "POST"
        });

        if (!refreshRes.ok) {
            // If Failed
            window.location.href = "login";
            return;
        }

        // Retry original request
        return fetch(url, options)
    }

    return res
}