"use client";

import { Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function Header({ toggleMenu }: any) {

  const router = useRouter();
  const pathname = usePathname();

  const handleMenuClick = () => {

    if (pathname === "/") {
      // Homepage → open mobile menu
      toggleMenu();
    } else {
      // Other pages → go home
      router.push("/");
    }

  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center gap-3 py-3">

        {/* MENU ICON */}

        <button
          onClick={handleMenuClick}
          className="lg:hidden"
        >
          <Menu size={22}/>
        </button>

        {/* COMPANY NAME */}

        <div
          onClick={() => router.push("/")}
          className="font-bold text-lg tracking-tight cursor-pointer"
        >
          One Point Financial & Tax Services
        </div>

      </div>

    </header>
  );
}