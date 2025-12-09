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
      <body className="bg-gray-100 min-h-screen text-gray-900">
        <header className="bg-blue-900 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Patoka</h1>
              <p className="text-white-200 text-md">
                Gibson County, Indiana
              </p>
            </div>

            <nav className="flex flex-wrap gap-4 text-sm">
              <Link href="/" className="hover:text-blue-200">
                Home
              </Link>
              <Link href="/ordinances" className="hover:text-blue-200">
                Ordinances
              </Link>
              <Link href="/meetings" className="hover:text-blue-200">
                Meetings
              </Link>
              <Link href="/minutes" className="hover:text-blue-200">
                Minutes
              </Link>
              <Link href="/alerts" className="hover:text-blue-200">
                Alerts
              </Link>
              <Link href="/admin/login" className="hover:text-blue-200 ml-auto md:ml-4">
                Admin Login
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
