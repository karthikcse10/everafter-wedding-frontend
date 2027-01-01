const DEFAULT_TIMEOUT_MS = 12000;
const inflightGets = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableStatus(status) {
  return status === 408 || status === 429 || status === 502 || status === 503 || status === 504;
}

export async function smoothFetch(url, options = {}) {
  const {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries = 1,
    retryDelayMs = 600,
    headers = {},
    signal: externalSignal,
    dedupeGet = true,
    ...rest
  } = options;

  const method = (rest.method || "GET").toUpperCase();
  const dedupeKey = dedupeGet && method === "GET" && !externalSignal ? `${method}:${url}` : null;

  if (dedupeKey && inflightGets.has(dedupeKey)) {
    const sharedResponse = await inflightGets.get(dedupeKey);
    return sharedResponse.clone();
  }

  const runRequest = async () => {
    let attempt = 0;

    while (true) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      const onAbort = () => controller.abort();
      if (externalSignal) {
        if (externalSignal.aborted) {
          clearTimeout(timer);
          throw new DOMException("Aborted", "AbortError");
        }
        externalSignal.addEventListener("abort", onAbort, { once: true });
      }

      try {
        const response = await fetch(url, {
          ...rest,
          method,
          cache: rest.cache || "no-store",
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            ...headers,
          },
          signal: controller.signal,
        });

        clearTimeout(timer);
        if (externalSignal) externalSignal.removeEventListener("abort", onAbort);

        if (isRetryableStatus(response.status) && attempt < retries) {
          attempt += 1;
          await sleep(retryDelayMs * attempt);
          continue;
        }

        return response;
      } catch (err) {
        clearTimeout(timer);
        if (externalSignal) externalSignal.removeEventListener("abort", onAbort);

        const isExternalAbort = externalSignal && externalSignal.aborted;
        if (isExternalAbort || attempt >= retries) {
          throw err;
        }

        attempt += 1;
        await sleep(retryDelayMs * attempt);
      }
    }
  };

  if (dedupeKey) {
    const promise = runRequest().finally(() => {
      inflightGets.delete(dedupeKey);
    });
    inflightGets.set(dedupeKey, promise);
    const response = await promise;
    return response.clone();
  }

  return runRequest();
}

export async function apiJson(url, options = {}) {
  const response = await smoothFetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export function onNetworkReconnect(callback) {
  if (typeof window === "undefined" || typeof callback !== "function") {
    return () => {};
  }

  let timer = null;
  const trigger = () => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(), 250);
  };

  const handleOnline = () => trigger();
  const handleVisibility = () => {
    if (document.visibilityState === "visible") trigger();
  };

  window.addEventListener("online", handleOnline);
  document.addEventListener("visibilitychange", handleVisibility);

  return () => {
    clearTimeout(timer);
    window.removeEventListener("online", handleOnline);
    document.removeEventListener("visibilitychange", handleVisibility);
  };
}
