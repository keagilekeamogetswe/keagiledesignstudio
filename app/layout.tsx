import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import "./story.css";
import "./pages.css";
import StudioMenu from "./home/studio-menu";
import StudioFooter from "./home/footer";
import { ThemeProvider } from "./theme";

export const metadata: Metadata = {
  title: { default: "Keagile Design Studio", template: "%s | Keagile Design Studio" },
  description: "A Gauteng design studio founded by Kulani Keagile, working across interiors, styling and bespoke lighting rooted in South African heritage.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" data-theme="light" className="h-full antialiased">
      <body className="relative flex min-h-full flex-col">
        <ThemeProvider>
          <Link href="#main-content" className="sr-only z-[60] bg-[#f5efe3] p-3 text-[#262018] focus:not-sr-only focus:absolute">Skip to content</Link>
          <StudioMenu />
          <main id="main-content">{children}</main>
          <StudioFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
