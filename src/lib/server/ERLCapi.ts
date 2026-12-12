import { API_KEY } from "$app/env/private";
import type { Result } from "#lib/types/Result.js";

export async function callERLCapi(key: string, path: string, method: "GET" | "POST", body?: object, searchParams?: URLSearchParams): Promise<Result<object>> {
    if (!API_KEY) throw new Error("Missing API_KEY in env");

    const url = new URL(path, "https://api.erlc.gg");

    if (searchParams) {
        for (const [name, val] of searchParams.entries()) {
            url.searchParams.append(name, val)
        }
    }

    let res: Response | undefined;

    try {
        res = await fetch(url, {
            method,
            headers: {
                "server-key": key,
                "Authorization": API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });
    } catch (err) {
        console.warn(err);
        return {ok: false, error: "Error while sending request"};
    }

    const resBody = await res.json()
    const code = resBody.code;

    if (!res.ok) {
        if (code == 3002) {
            return {ok: false, error: "Server offline"}
        }

        console.warn(resBody);
        return {ok: false, error: `Error while sending request: ${res.status}`};
    }

    return {ok: true, data: resBody};
}