/**
 * زكاتي (Zakaty) - وحدة جلب الأسعار المباشرة والتخزين المؤقت الآمن
 */
window.ZAKATY_API = (function () {
    const CACHE_KEY = 'zakaty_shared_prices_v1';
    const OUNCE_TO_GRAM = 31.1035;

    async function fetchWithTimeout(url, timeoutMs = 6000) {
        if (typeof AbortController !== 'undefined') {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeoutMs);
            try {
                return await fetch(url, { signal: controller.signal });
            } finally {
                clearTimeout(timer);
            }
        }
        return fetch(url);
    }

    async function fetchGoldPriceUSD() {
        const endpoints = [
            {
                url: 'https://api.metals.live/v1/spot/gold',
                parse: (d) => Array.isArray(d) && d[0] && d[0].price ? parseFloat(d[0].price) : null
            },
            {
                url: 'https://api.gold-api.com/price',
                parse: (d) => d && d.price ? parseFloat(d.price) : null
            }
        ];
        for (const ep of endpoints) {
            try {
                const res = await fetchWithTimeout(ep.url, 5000);
                if (!res.ok) continue;
                const data = await res.json();
                const ounce = ep.parse(data);
                if (ounce && ounce > 100) {
                    return Math.round((ounce / OUNCE_TO_GRAM) * 100) / 100;
                }
            } catch (_) {
                // تجربة المصدر الاحتياطي التالي
            }
        }
        return null;
    }

    async function fetchSilverPriceUSD() {
        try {
            const res = await fetchWithTimeout('https://api.metals.live/v1/spot/silver', 5000);
            if (!res.ok) return null;
            const data = await res.json();
            const ounce = Array.isArray(data) && data[0] && data[0].price ? parseFloat(data[0].price) : null;
            if (ounce && ounce > 1) {
                return Math.round((ounce / OUNCE_TO_GRAM) * 100) / 100;
            }
        } catch (_) {}
        return null;
    }

    async function fetchExchangeRates() {
        // open.er-api.com يدعم أكثر من 160 عملة بما فيها SAR, AED, KWD, EGP, IQD, PKR
        try {
            const res = await fetchWithTimeout('https://open.er-api.com/v6/latest/USD', 7000);
            if (res.ok) {
                const data = await res.json();
                if (data && data.rates) {
                    return data.rates;
                }
            }
        } catch (_) {}

        // احتياطي: Frankfurter للعملات المدعومة من البنك المركزي الأوروبي
        try {
            const res = await fetchWithTimeout('https://api.frankfurter.app/latest?from=USD', 7000);
            if (res.ok) {
                const data = await res.json();
                if (data && data.rates) {
                    return data.rates;
                }
            }
        } catch (_) {}
        return null;
    }

    function saveCache(payload) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                ...payload,
                updatedAt: Date.now()
            }));
        } catch (_) {}
    }

    function loadCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (_) {
            return null;
        }
    }

    async function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (_) {}
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (_) {
            return false;
        }
    }

    return {
        fetchWithTimeout,
        fetchGoldPriceUSD,
        fetchSilverPriceUSD,
        fetchExchangeRates,
        saveCache,
        loadCache,
        copyText
    };
})();
