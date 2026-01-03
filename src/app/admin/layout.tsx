import { ReactNode } from "react";
import I18nProvider from "@/components/I18nProvider";
import AdminNavigation from "@/components/AdminNavigation";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <AdminNavigation />
      {children}
    </I18nProvider>
  );
}
