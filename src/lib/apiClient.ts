import type { ApiResponse, ApiError } from "@/types/api";
import { getToken, clearAuth } from "@/lib/authStorage";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_URL no está definida. Revisa .env.local");
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly fieldErrors?: Record<string, string>;

  constructor(err: ApiError) {
    super(err.message);
    this.name = "ApiClientError";
    this.status = err.status;
    this.fieldErrors = err.errors;
  }
}

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions {
  method?: Method;
  body?: unknown;
  auth?: boolean;
  signal?: AbortSignal;
}

export async function apiRequest<T>(
  path: string,
  { method = "GET", body, auth = true, signal }: RequestOptions = {}
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      credentials: "include",
      signal,
    });
  } catch (e) {
    // Aborts (StrictMode, navegación, unmount) deben propagarse intactos
    // para que los consumidores con AbortController los puedan ignorar.
    if (isAbortError(e) || signal?.aborted) throw e;
    throw new ApiClientError({
      status: 0,
      message: "No se pudo contactar al servidor. Verifica tu conexión.",
    });
  }

  const text = await res.text();
  const payload: unknown = text ? safeJsonParse(text) : null;

  if (!res.ok) {
    if (res.status === 401) {
      clearAuth();
    }
    const errBody: ApiError = isApiError(payload)
      ? payload
      : {
          status: res.status,
          message: res.statusText || "Error de red",
        };
    throw new ApiClientError(errBody);
  }

  const envelope = payload as ApiResponse<T> | null;
  return (envelope?.data ?? null) as T;
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function isApiError(p: unknown): p is ApiError {
  return (
    typeof p === "object" &&
    p !== null &&
    typeof (p as ApiError).status === "number" &&
    typeof (p as ApiError).message === "string"
  );
}

function isAbortError(e: unknown): boolean {
  return (
    typeof e === "object" &&
    e !== null &&
    (e as { name?: string }).name === "AbortError"
  );
}
