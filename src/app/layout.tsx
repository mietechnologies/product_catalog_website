import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/lib/auth/AuthContext";

export const metadata: Metadata = {
  title: "MieTech — 3D-Printed Products",
  description:
    "Browse the MieTech catalog of high-quality 3D prints, from tabletop miniatures to figurines, toys, and decor.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <ToastProvider>
          <AuthProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-neutral/15 bg-surface py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center text-xs text-neutral">
                MieTechnologies &mdash; Making It Easier
              </div>
            </footer>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
