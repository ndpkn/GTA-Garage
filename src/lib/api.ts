export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const parseError = async (response: Response): Promise<string> => {
  try {
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null && "error" in body && typeof body.error === "string") {
      return body.error;
    }
  } catch {
    // The response is not JSON.
  }
  return "Не получилось связаться с сервером.";
};

export const apiFetch = async (path: string, init: RequestInit = {}): Promise<Response> => {
  let response: Response;
  try {
    response = await fetch(path, {
      ...init,
      credentials: "include",
      headers: {
        ...(init.body && !(init.body instanceof Blob) ? { "content-type": "application/json" } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError("Нет сети. Проверьте подключение и попробуйте ещё раз.", 0);
  }

  if (!response.ok) {
    throw new ApiError(await parseError(response), response.status);
  }
  return response;
};

export const apiJson = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
  const response = await apiFetch(path, init);
  return (await response.json()) as T;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
};

export const probeApi = async (): Promise<boolean> => {
  try {
    const response = await fetch("/api/health", { credentials: "include" });
    return response.ok;
  } catch {
    return false;
  }
};

export const fetchMe = async (): Promise<AuthUser | null> => {
  const data = await apiJson<{ user: AuthUser | null }>("/api/auth/me");
  return data.user;
};

export const registerAccount = async (email: string, password: string, name: string): Promise<AuthUser> => {
  const data = await apiJson<{ user: AuthUser }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, name }),
  });
  return data.user;
};

export const loginAccount = async (email: string, password: string): Promise<AuthUser> => {
  const data = await apiJson<{ user: AuthUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data.user;
};

export const logoutAccount = async (): Promise<void> => {
  await apiJson("/api/auth/logout", { method: "POST" });
};

export const saveAccountName = async (name: string): Promise<AuthUser> => {
  const data = await apiJson<{ user: AuthUser }>("/api/profile", {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
  return data.user;
};
