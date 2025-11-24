"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
 import { useCart } from "@/app/cartcontext/CartContext"; // ✅ सही import
export default function Page() {
  const { cartCount } = useCart();

  return (
    <div className="flex justify-center items-start">
      <nav className="bg-gray-800 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex-shrink-0 ml-5">
              <Image
                src="https://foodnation.ro/cdn/shop/files/Logo_FN_310x@2x.png?v=1656503381"
                alt="Logo"
                width={60}
                height={60}
              />
            </div>
            <div className="hidden sm:flex space-x-4 items-center">
              <Link
                href="/home"
                className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Home
              </Link>
              <Link
                href="/pages/about"
                className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Contact
              </Link>
              <Link
                href="/menu"
                className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Menu
              </Link>
              <Link href="/pages/login">
                <Button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                  Login
                </Button>
              </Link>
              <div className="relative ml-4">
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-2 py-0.5">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
