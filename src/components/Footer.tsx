import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-8 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} NotifyHub Campus Broadcast Network. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-slate-300 transition">Home</Link>
          <Link href="/contact" className="hover:text-slate-300 transition">Contact Admin</Link>
        </div>
      </div>
    </footer>
  );
}