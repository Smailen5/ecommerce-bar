"use client";

import { Button } from "@/components/ui/button";
import { navigationLinks } from "@/config/navigation";
import Link from "next/link";
import { useState } from "react";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed left-0 right-0 top-0 z-30 border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex-shrink-0">
            <Link href="/" className="font-bold">
              Ecommerce Bar
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground hover:text-muted-foreground"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="block md:hidden">
            <Button onClick={() => setIsOpen(true)}>Menu</Button>
          </div>

          <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
      </div>
    </nav>
  );
}
