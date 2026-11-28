import { ref } from "vue";

type METHOD = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export function useFetch<T>(url: string) {
  const data = ref<T | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const request = async <B>(method: METHOD, body?: unknown) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-type": "application/json; charset=UTF-8" },
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) {
        throw new Error("Error HTTP");
      }

      data.value = await response.json();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Error";
    } finally {
      loading.value = false;
    }
  };

  const httpClient = {
    get: () => request("GET"),
    post: (body: unknown) => request("POST", body),
    put: (body: unknown) => request("PUT", body),
    patch: (body: unknown) => request("PATCH", body),
    delete: () => request("DELETE"),
  };

  return {
    loading,
    error,
    data,
    httpClient,
  };
}
