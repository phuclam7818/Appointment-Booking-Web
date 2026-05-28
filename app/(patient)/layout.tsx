import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-6">
        {children}
      </main>
      <Footer />
    </>
  );
}