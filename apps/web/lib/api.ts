// export const api = async (
//     path: string,
//     data?: any
// ) => {
//     const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}${path}`,
//         {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             credentials: "include",
//             body: JSON.stringify(data)
//         }
//     );

//     if (!res.ok) throw new Error("Request failed");
//     return res.json();
// };






// export const api = async (path: string, data?: any) => {
//     const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}${path}`,
//         {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             credentials: "include",
//             body: JSON.stringify(data)
//         }
//     );

//     const result = await res.json();

//     if (!res.ok) {
//         throw new Error(result.message || "Request failed");
//     }

//     return result;
// };




// type Method = "GET" | "POST" | "PUT" | "DELETE";

// export const api = async (
//     path: string,
//     method: Method = "GET",
//     data?: any
// ) => {
//     const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}${path}`,
//         {
//             method,
//             headers: { "Content-Type": "application/json" },
//             credentials: "include",
//             body: data ? JSON.stringify(data) : undefined,
//         }
//     );

//     const result = await res.json();

//     if (!res.ok) {
//         throw new Error(result.message || "Request failed");
//     }

//     return result;
// };



type Method = "GET" | "POST" | "PUT" | "DELETE";

export const api = async (
    path: string,
    method: Method = "GET",
    data?: any
) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${path}`,
        {
            method,
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: data ? JSON.stringify(data) : undefined,
        }
    );

    const text = await res.text();

    let result;
    try {
        result = text ? JSON.parse(text) : null;
    } catch {
        throw new Error("Server did not return JSON");
    }

    if (!res.ok) {
        throw new Error(result?.message || "Request failed");
    }

    return result;
};
