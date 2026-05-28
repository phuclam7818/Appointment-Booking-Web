import SessionWrapper from "@/components/SessionWrapper";
import "./globals.css";

export const metadata = {
  title: "MediBook",
  description: "Book a doctor appointment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <SessionWrapper>{children}</SessionWrapper>
      </body>
    </html>
  );
}
