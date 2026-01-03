"use client";

import { usePathname } from "next/navigation";
import Navigation from "./Navigation";

export default function ConditionalNavigation() {
  const pathname = usePathname();
  
  // Ẩn Navigation trên các trang login và admin
  if (pathname?.startsWith("/login") || pathname?.startsWith("/admin")) {
    return null;
  }
  
  return <Navigation />;
}
