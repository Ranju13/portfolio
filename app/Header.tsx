'use client';

import { useRouter } from "next/navigation";

export default function Header() {
    const router = useRouter();
    return (
    <header className="text-center text-4xl font-bold mt-6 mb-12 hover:cursor-pointer text-blue-700" onClick={() => router.push("/")}>
        My Portfolio
    </header>
    );
}