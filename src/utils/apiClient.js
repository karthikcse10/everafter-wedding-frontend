const DEFAULT_TIMEOUT_MS = 12000;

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
    ...rest
  } = options;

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
}

export function onNetworkReconnect(callback) {
  if (typeof window === "undefined" || typeof callback !== "function") {
    return () => {};
  }

  const handleOnline = () => callback();
  const handleVisibility = () => {
    if (document.visibilityState === "visible") callback();
  };

  window.addEventListener("online", handleOnline);
  document.addEventListener("visibilitychange", handleVisibility);

  return () => {
    window.removeEventListener("online", handleOnline);
    document.removeEventListener("visibilitychange", handleVisibility);
  };
}
