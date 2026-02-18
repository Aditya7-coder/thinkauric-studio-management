// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { api } from "@/lib/api";

// export default function RegisterPage() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [confirm, setConfirm] = useState("");
//     const [show, setShow] = useState(false);
//     const router = useRouter();

//     const submit = async () => {
//         if (password !== confirm) {
//             alert("Passwords do not match");
//             return;
//         }

//         try {
//             await api("/api/auth/register", { email, password });
//             router.push("/dashboard");
//         } catch (err: any) {
//             alert(err.message);
//         }
//     };


//     return (
//         <div className="h-screen flex items-center justify-center">
//             <div className="bg-white p-6 rounded shadow w-80">
//                 <h1 className="text-xl mb-4">Register</h1>
//                 <input
//                     className="border w-full mb-2 p-2"
//                     placeholder="Email"
//                     onChange={(e) => setEmail(e.target.value)}
//                 />
//                 <input
//                     className="border w-full mb-2 p-2"
//                     type={show ? "text" : "password"}
//                     placeholder="Password"
//                     onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <input
//                     className="border w-full mb-2 p-2"
//                     type={show ? "text" : "password"}
//                     placeholder="Confirm Password"
//                     onChange={(e) => setConfirm(e.target.value)}
//                 />
//                 <button
//                     onClick={() => setShow(!show)}
//                     className="text-sm mb-2"
//                 >
//                     Toggle Password
//                 </button>
//                 <button
//                     onClick={submit}
//                     className="bg-black text-white w-full p-2 rounded"
//                 >
//                     Register
//                 </button>
//             </div>
//         </div>
//     );
// }





"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterDisabled() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/login");
    }, [router]);

    return null;
}
