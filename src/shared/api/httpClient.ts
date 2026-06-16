// src/shared/api/httpClient.ts

interface RequestOptions extends RequestInit {
    timeoutSeconds?: number;
    auth?: boolean;
    retry?: boolean;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

class HttpClient {
    async get<T>(url: string, options: RequestOptions = {}): Promise<T> {
        return this.request<T>(url, {
            ...options,
            method: 'GET',
        });
    }

    async post<T>(
        url: string,
        body?: unknown,
        options: RequestOptions = {},
    ): Promise<T> {
        return this.request<T>(url, {
            ...options,
            method: 'POST',
            body: this.prepareBody(body),
        });
    }

    async put<T>(
        url: string,
        body?: unknown,
        options: RequestOptions = {},
    ): Promise<T> {
        return this.request<T>(url, {
            ...options,
            method: 'PUT',
            body: this.prepareBody(body),
        });
    }

    private async request<T>(
        url: string,
        options: RequestOptions,
    ): Promise<T> {
        const response = await this.send(url, options);

        if (
            response.status === 401 &&
            options.auth !== false &&
            options.retry !== true
        ) {

            return this.request<T>(url, {
                ...options,
                retry: true,
            });
        }

        return this.parseResponse<T>(response);
    }

    private async send(
        url: string,
        options: RequestOptions,
    ): Promise<Response> {
        const controller = new AbortController();
        const timeout = options.timeoutSeconds ?? 60;

        const timeoutId = window.setTimeout(() => {
            controller.abort();
        }, timeout * 1000);

        try {
            const headers = new Headers(options.headers);

            const isFormData = options.body instanceof FormData;

            if (!isFormData && !headers.has('Content-Type')) {
                headers.set('Content-Type', 'application/json');
            }

            return await fetch(`${API_BASE_URL}${url}`, {
                ...options,
                headers,
                signal: controller.signal,
            });
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                throw new Error('Connection timeout.');
            }

            throw error;
        } finally {
            clearTimeout(timeoutId);
        }
    }

    private prepareBody(body?: unknown): BodyInit | undefined {
        if (!body) {
            return undefined;
        }

        if (body instanceof FormData) {
            return body;
        }

        if (
            body instanceof Blob ||
            body instanceof ArrayBuffer ||
            typeof body === 'string'
        ) {
            return body as BodyInit;
        }

        return JSON.stringify(body);
    }

    private async parseResponse<T>(response: Response): Promise<T> {
        if (!response.ok) {
            const message = await this.parseError(response);
            throw new Error(message);
        }

        if (response.status === 204) {
            return undefined as T;
        }

        return response.json() as Promise<T>;
    }

    private async parseError(response: Response): Promise<string> {
        try {
            const data = await response.json();

            if (Array.isArray(data.message)) {
                return data.message.join(', ');
            }

            return data.message ?? `HTTP Error ${response.status}`;
        } catch {
            return `HTTP Error ${response.status}`;
        }
    }
}

export const httpClient = new HttpClient();