import { ReactNode } from "react";
import I18nProvider from "@/components/I18nProvider";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      {children}
    </I18nProvider>
  );
}
