import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";

export function useFetch(url) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchData() {

            try {
                const result = await apiFetch(url);
                setData(result);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        }

        fetchData();

    }, [url]);

    return { data, loading, error };
}