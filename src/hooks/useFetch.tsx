import { useState, useCallback } from "react";




// Use an environment variable for security
const accessToken = '2b7723844c9c06a75d05c917f0639242bb9e0b77';

export function useFetch<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const triggerFetch = useCallback(async (longUrl: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch("https://api-ssl.bitly.com/v4/shorten", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ long_url: longUrl }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to shorten URL");
      }

      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);


  return { data, loading, error, triggerFetch };
}
// export function useFetch<T = unknown>(url: string, options?: RequestInit) {

//   const [data, setData] = useState<T | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//     const accessToken = '2b7723844c9c06a75d05c917f0639242bb9e0b77';

//     const apiUrl = 'https://api-ssl.bitly.com/v4/shorten';
//     const headers = {
//         'Authorization': `Bearer ${accessToken}`,
//         'Content-Type': 'application/json'
//     };
//     const bodyData = JSON.stringify({
//         "long_url": url
//     });
//   const triggerFetch = useCallback(async (url: string, options?: RequestInit) => {
//     setLoading(true);
//     setError(null);
//     if (!url) return;
//     const controller = new AbortController();
//     try {
//       const response = await fetch(apiUrl, {
//             method: 'POST',
//             headers: headers,
//             body: bodyData,
//             signal: controller.signal
//         });
//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
//       const result = await response.json();
//       setData(result);
//     } catch (err: any) {
//       setError(err.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   return { data, loading, error, triggerFetch };
// }
//   const [data, setData] = useState<T | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<Error | null>(null);

//     const accessToken = '2b7723844c9c06a75d05c917f0639242bb9e0b77';

//     const apiUrl = 'https://api-ssl.bitly.com/v4/shorten';
//     const headers = {
//         'Authorization': `Bearer ${accessToken}`,
//         'Content-Type': 'application/json'
//     };
//     const bodyData = JSON.stringify({
//         "long_url": url
//     });

//   const optionsString = JSON.stringify(options);

//   useEffect(() => {
//     if (!url) return;
//     const controller = new AbortController();
    
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const response = await fetch(apiUrl, {
//             method: 'POST',
//             headers: headers,
//             body: bodyData,
//             signal: controller.signal
//         })
//         if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//         const result = await response.json();
//         setData(result);
//       } catch (err: unknown) {
//         if (err instanceof Error && err.name !== "AbortError") {
//           setError(err);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//     return () => controller.abort();
//   }, [url]); 

  //add optionsString to brackets with url if not working
//   return { data, loading, error };
// }