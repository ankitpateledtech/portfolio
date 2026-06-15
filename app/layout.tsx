import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankit Patel — Senior Software Engineer | Java & Python Developer",
  description:
    "Personal portfolio of Ankit Patel, Senior Software Engineer with 8+ years of experience in Java, Spring Boot, Python, microservices, and cloud-native applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
