import "./globals.css";
import Link from "next/link";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.className}>
      <body className="layout-body">
        <header className="layout-header">
          <div className="header-wrapper">
            <div className="header-brand">
              <h1 className="brand-title">Patoka</h1>
              <p className="brand-subtitle">Gibson County, Indiana</p>
            </div>

            <nav className="header-nav">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/ordinances" className="nav-link">Ordinances</Link>
              <Link href="/meetings" className="nav-link">Meetings</Link>
              <Link href="/minutes" className="nav-link">Minutes</Link>
              <Link href="/alerts" className="nav-link">Alerts</Link>
              <Link href="/admin/login" className="nav-link nav-link-admin">Admin Login</Link>
            </nav>
          </div>
        </header>

        <main className="layout-main">{children}</main>
      </body>
    </html>
  );
}
