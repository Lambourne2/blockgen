"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Settings } from "lucide-react";

export function Nav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/builds", label: "My Builds" },
    { href: "/canvas", label: "Canvas" },
  ];

  return (
    <nav className="border-b border-card-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image
              src="/brand/blockgen-logo.svg"
              alt="BlockGen"
              width={32}
              height={38}
              className="text-ink"
            />
            <div className="flex flex-col">
              <span className="text-xl font-semibold text-ink">BlockGen</span>
              <span className="text-xs text-ink-muted hidden sm:block">From Screenshot to Structure</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-ink bg-card"
                      : "text-ink-muted hover:text-ink hover:bg-card/50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <Link
              href="/settings"
              className="p-2 rounded hover:bg-card transition-colors text-accent"
              aria-label="Settings"
            >
              <Settings size={20} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
