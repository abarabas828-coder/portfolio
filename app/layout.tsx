import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Барабаш Евгений | Портфолио",
    description: "Техник-программист • Разработка сайтов и приложений • Репетитор",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "Барабаш Евгений | Портфолио",
        description: "Разработка сайтов, приложений и индивидуальное обучение",
        images: [{ url: "/og-image.jpg" }],
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru" className="dark scroll-smooth">
            <body className={inter.className}>
                {children}
            </body>
        </html>
    );
}