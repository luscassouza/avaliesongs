'use client'

import { Poppins } from "next/font/google";
import "./globals.css";
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!loading) {
      // Rotas que não precisam de autenticação
      const publicRoutes = ['/login', '/signup', '/']
      const isPublicRoute = publicRoutes.includes(pathname)
      
      if (!user && !isPublicRoute) {
        router.push('/login')
      } else if (user && pathname === '/login') {
        router.push('/')
      }
    }
  }, [user, loading, pathname, router])

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <html lang="en">
        <body className={`${poppins.variable} font-sans antialiased`}>
          <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="text-white">Carregando...</div>
          </div>
        </body>
      </html>
    )
  }

  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
