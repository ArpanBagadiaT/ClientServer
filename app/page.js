"use client"
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black space-x-5">
      <Link href="/client">Client side</Link>
      <Link href="/server">Server side</Link>
      <Link href="/serversideprops">Server Side Props</Link>
    </div>
  );
}
