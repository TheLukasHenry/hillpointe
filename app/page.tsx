"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {/* Logo with fade-in, slide-up, and float animation */}
        <div className="animate-[fadeInUp_0.8s_ease-out] hover:animate-[float_3s_ease-in-out_infinite]">
          <Image
            className="dark:invert transition-transform duration-300 hover:scale-110"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
        </div>

        {/* List with staggered fade-in animations */}
        <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2 tracking-[-.01em] animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-[family-name:var(--font-geist-mono)] font-semibold transition-all duration-300 hover:scale-105 hover:bg-black/[.1] dark:hover:bg-white/[.12] inline-block">
              app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em] animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
            Save and see your changes instantly.
          </li>
        </ol>

        {/* Buttons with enhanced animations */}
        <div className="flex gap-4 items-center flex-col sm:flex-row animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
          <a
            className="group rounded-full border border-solid border-transparent transition-all duration-300 flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert transition-transform duration-300 group-hover:rotate-12"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="group rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-all duration-300 flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px] hover:scale-105 hover:shadow-lg"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="transition-transform duration-300 group-hover:translate-x-[-4px]">Read our docs</span>
          </a>
        </div>
      </main>

      {/* Footer with fade-in from bottom */}
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center animate-[fadeInUp_0.8s_ease-out_0.8s_both]">
        <a
          className="group flex items-center gap-2 hover:underline hover:underline-offset-4 transition-all duration-300 hover:scale-110"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="transition-transform duration-300 group-hover:rotate-[-10deg]"
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="group flex items-center gap-2 hover:underline hover:underline-offset-4 transition-all duration-300 hover:scale-110"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="transition-transform duration-300 group-hover:scale-110"
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="group flex items-center gap-2 hover:underline hover:underline-offset-4 transition-all duration-300 hover:scale-110"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="transition-transform duration-300 group-hover:rotate-[360deg]"
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          <span className="transition-transform duration-300 group-hover:translate-x-1">Go to nextjs.org →</span>
        </a>
      </footer>
    </div>
  );
}
