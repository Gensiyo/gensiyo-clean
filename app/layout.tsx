// app/layout.tsx
import type { Metadata } from "next";
import { cookies } from "next/headers";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ThemeProvider from "@/components/ThemeProvider";
import type { Lang } from "@/lib/lang";
import { getLangFromRequest } from "@/lib/lang";

export const metadata: Metadata = {
  metadataBase: new URL("https://gensiyo.com"),
  title: "GENSIYO",
  description: "A Decision Governance Platform for the Cognitive Economy",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang: Lang = await getLangFromRequest();

  // Next 15: cookies() 要 await
  const c = await cookies();
  const isMember = c.get("member")?.value === "active";

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SiteHeader currentLang={lang} isMember={isMember} />
          <main className="min-h-[70vh]">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}

