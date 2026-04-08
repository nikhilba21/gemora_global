import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div>
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="container-default h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-brand text-xl">Gemora Global</Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/products">Products</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/auth/login">Login</Link>
            <Link href="/admin/dashboard">Admin</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <a
        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Hi%20I%20need%20a%20bulk%20jewellery%20quote`}
        className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp Inquiry
      </a>
    </div>
  );
}
