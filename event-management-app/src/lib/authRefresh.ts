export async function authFetch(url: string, options: RequestInit = {}) {
  let res = await fetch(url, { ...options, credentials: "include" });

  if (res.status === 401 || res.status === 403) {
    // Try to refresh tokens
    const refresh = await fetch("/api/auth/refresh", { method: "POST" });

    if (!refresh.ok) {
      // Refresh failed → redirect to login
      window.location.href = "/login";
      return res;
    }

    // Retry original request
    res = await fetch(url, { ...options, credentials: "include" });
  }

  return res;
}
