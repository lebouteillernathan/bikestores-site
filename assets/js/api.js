const ApiClient = (() => {
    const unique = (values) => [...new Set(values.filter(Boolean))];

    const tryParseJson = (rawBody) => {
        const cleaned = String(rawBody || '').replace(/^\uFEFF/, '').trim();

        if (cleaned === '') {
            return {};
        }

        try {
            return JSON.parse(cleaned);
        } catch (error) {
            // Some shared hosting stacks prepend warnings/HTML before JSON.
            const start = cleaned.search(/[\[{]/);
            const endObject = cleaned.lastIndexOf('}');
            const endArray = cleaned.lastIndexOf(']');
            const end = Math.max(endObject, endArray);

            if (start >= 0 && end > start) {
                const candidate = cleaned.slice(start, end + 1);
                return JSON.parse(candidate);
            }

            throw error;
        }
    };

    const normalizeBase = (base) => {
        return String(base || '').trim().replace(/\/+$/, '');
    };

    const getBaseCandidates = () => {
        const configuredBase = normalizeBase(window.APP_CONFIG.API_BASE_URL);
        const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        const isFileProtocol = window.location.protocol === 'file:';

        if (isLocalHost || isFileProtocol) {
            return unique([
                configuredBase,
                '/bikestores/public',
                'http://localhost:8888/index.php',
                'http://127.0.0.1:8888/index.php',
                'http://localhost:8888',
                'http://127.0.0.1:8888'
            ]);
        }

        return unique([
            configuredBase,
            '/bikestores/public'
        ]);
    };

    const request = async (method, path, body = null) => {
        const headers = { 'Content-Type': 'application/json' };
        const bases = getBaseCandidates();
        let lastNetworkError = null;
        let lastHttpError = null;

        if (method !== 'GET' && path !== '/login') {
            headers['X-API-Key'] = window.APP_CONFIG.API_KEY;
        }

        for (const base of bases) {
            const url = `${base}${path}`;

            try {
                const response = await fetch(url, {
                    method,
                    headers,
                    body: body ? JSON.stringify(body) : null
                });

                const rawBody = await response.text();
                let data;

                try {
                    data = tryParseJson(rawBody);
                } catch (error) {
                    const sample = String(rawBody || '').replace(/\s+/g, ' ').slice(0, 140);
                    lastHttpError = new Error(`Invalid JSON response from ${url} (status ${response.status}). Sample: ${sample}`);
                    continue;
                }

                if (!response.ok) {
                    const error = new Error(data.error || 'Request failed');
                    error.status = response.status;

                    // If base is wrong (not found/route mismatch), try next candidate.
                    if (
                        response.status === 404 ||
                        response.status === 405 ||
                        (response.status >= 500 && response.status <= 599) ||
                        data.error === 'Route not found'
                    ) {
                        lastHttpError = error;
                        continue;
                    }

                    // Business/auth errors from API should stop immediately.
                    throw error;
                }

                // Response is 2xx but not JSON from API (likely wrong base), try next candidate.
                if (data && data.__parseError === true) {
                    continue;
                }

                // Persist the working API base to reduce future retries.
                window.APP_CONFIG.API_BASE_URL = base;

                return data;
            } catch (error) {
                if (error instanceof TypeError) {
                    lastNetworkError = error;
                    continue;
                }

                throw error;
            }
        }

        if (lastHttpError) {
            throw lastHttpError;
        }

        const networkError = new Error('Cannot reach API server. Check API URL and server availability.');
        networkError.cause = lastNetworkError;
        throw networkError;
    };

    return {
        login: async (payload) => {
            const email = String(payload?.email || '');
            const password = String(payload?.password || '');

            return request('POST', '/session.php', {
                email,
                passcode: password,
                password
            });
        },
        list: (resource) => request('GET', `/${resource}`),
        get: (resource, id) => request('GET', `/${resource}/${id}`),
        create: (resource, payload) => request('POST', `/${resource}`, payload),
        update: (resource, id, payload) => request('POST', `/${resource}/${id}?_method=PUT`, payload),
        remove: (resource, id) => request('POST', `/${resource}/${id}?_method=DELETE`)
    };
})();
