import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-blue-600">🏥 MediBook</h2>
          <p className="text-gray-500 text-sm">
            Making healthcare simple and accessible for everyone. Find doctors and book appointments </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <Link href="/doctors" className="hover:text-blue-600">Find Doctors</Link>
            </li>
            <li>
              <Link href="/appointments" className="hover:text-blue-600">Appointments</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-600">About</Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <Link href="/help" className="hover:text-blue-600">Help Center</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600">Contact Us</Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>Email: support@medibook.com</li>
            <li>Phone: +84 123 456 789</li>
            <li>Location: Ho Chi Minh City</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-black">
        © {new Date().getFullYear()} MediBook. All rights reserved.
      </div>
    </footer>
  );
}