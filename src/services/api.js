export async function apiFetch(url, options = {}) {

    // ===== Request Interceptor =====
    console.log("Sending Request:", url);

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    try {
        const response = await fetch(url, {
            ...options,
            headers,
        });

        // ===== Response Interceptor =====
        console.log("Response Status:", response.status);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        return await response.json();

    } catch (error) {

        console.error("API Error:", error.message);

        throw error;
    }
}