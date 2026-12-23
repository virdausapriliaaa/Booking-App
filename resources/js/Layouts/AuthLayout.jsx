import { Link } from '@inertiajs/react';
import { CalendarCheck2, Landmark, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-ivory font-sans text-cocoa antialiased lg:grid lg:grid-cols-2">
            <aside className="relative hidden overflow-hidden bg-espresso text-ivory lg:flex lg:flex-col lg:justify-between lg:p-12">
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />

                <Link href="/" className="relative flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory/10 text-champagne">
                        <Landmark className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <span className="leading-tight">
                        <span className="block font-display text-lg font-semibold">Event Venue</span>
                        <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-champagne">
                            Booking System
                        </span>
                    </span>
                </Link>

                <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-champagne">
                        Ruang untuk setiap momen
                    </p>
                    <h2 className="mt-4 font-display text-5xl font-semibold leading-tight">
                        Temukan venue yang
                        <span className="text-champagne"> pantas</span> untuk acara Anda.
                    </h2>
                    <ul className="mt-10 space-y-5 text-ivory/80">
                        <li className="flex items-start gap-3">
                            <CalendarCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                            <span>Jadwal terkonfirmasi terlindungi dari double booking.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                            <span>Setiap pengajuan ditinjau admin sebelum disetujui.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                            <span>Pembayaran langsung di lokasi, dicatat resmi oleh admin.</span>
                        </li>
                    </ul>
                </div>

                <p className="relative text-sm text-ivory/50">
                    &copy; {new Date().getFullYear()} Event Venue Booking System.
                </p>
            </aside>

            <main className="flex min-h-screen flex-col justify-center px-4 py-10 sm:px-10 lg:px-16">
                <Link href="/" className="mb-10 flex items-center gap-3 self-start lg:hidden">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cocoa text-champagne">
                        <Landmark className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-lg font-semibold">Event Venue</span>
                </Link>

                <div className="mx-auto w-full max-w-md">{children}</div>
            </main>
        </div>
    );
}
