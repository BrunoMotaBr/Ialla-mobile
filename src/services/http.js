import { BASE_URL } from "./api";
let AUTH_TOKEN = null;

export function setAuthToken(token){
    AUTH_TOKEN = token || null;
}

export async function http(path, opts = {}) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 10000)

    try
    {
        const headers = {
            "Content-Type": "application/json",
            ...(opts.headers || {})
        };
        if(AUTH_TOKEN) headers.Authorization = `Bearer ${AUTH_TOKEN}`;

        const res = await fetch(`${BASE_URL}${path}`,{
            ...opts,
            headers,
            signal: ctrl.signal,
        })
        const data = await res.json().catch(() => ({}));
        if(!res.ok)throw data;

        return data;
    }finally
    {
        clearTimeout(t);
    }
    

}