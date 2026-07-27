import type { Metadata } from "next";import { Toaster } from "sonner";import "./globals.css";
export const metadata:Metadata={title:{default:"RuangTugas",template:"%s · RuangTugas"},description:"Kelola tugas kuliah dengan lebih tenang."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}<Toaster richColors position="top-right"/></body></html>}

