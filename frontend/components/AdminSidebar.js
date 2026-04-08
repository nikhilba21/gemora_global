import Link from 'next/link';

export default function AdminSidebar() {
  return (
    <aside className="w-56 bg-white border-r min-h-screen p-4 space-y-3">
      <h2 className="font-bold text-lg">Admin</h2>
      <nav className="flex flex-col gap-2 text-sm">
        <Link href="/admin/dashboard">Dashboard</Link>
        <Link href="/admin/dashboard?tab=products">Products</Link>
        <Link href="/admin/dashboard?tab=orders">Orders</Link>
        <Link href="/admin/dashboard?tab=inquiries">Inquiries</Link>
      </nav>
    </aside>
  );
}
