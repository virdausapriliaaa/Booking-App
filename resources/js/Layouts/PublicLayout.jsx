import { Link, router, usePage } from '@inertiajs/react';
import { Landmark, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout({ children }) {
    const { url, props } = usePage();
    const user = props.auth?.user ?? null;
    const [menuOpen, setMenuOpen] = useState(false);

    const dashboardHref = user?.role === 'admin' ? '/admin' : '/customer/dashboard';

    const isActive = (path) =>
        path === '/' ? url === '/' : url === path || url.startsWith(`${path}?`);

    const navLinkClass = (path) =>
        `rounded-full px-4 py-2 text-sm font-semibold transition ${
            isActive(path)
                ? 'bg-cocoa text-ivory'
                : 'text-cocoa hover:bg-beige'
        }`;

    return (
        <div className="flex min-h-screen flex-col bg-ivory font-sans text-cocoa antialiased">
            <header className="sticky top-0 z-40 border-b border-beige bg-ivory/90 backdrop-blur">
                <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cocoa text-champagne">
                            <Landmark className="h-6 w-6" strokeWidth={1.5} />
                        </span>
                        <span className="leading-tight">
                            <span className="block font-display text-lg font-semibold">
                                Event Venue
                            </span>
                            <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-dark">
                                Booking System
                            </span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        <Link href="/" className={navLinkClass('/')}>
                            Beranda
                        </Link>
                        <Link href="/venues" className={navLinkClass('/venues')}>
                            Venue
                        </Link>
                        <a href="/#kontak" className="rounded-full px-4 py-2 text-sm font-semibold text-cocoa transition hover:bg-beige">
                            Kontak
                        </a>
                    </nav>

                    <div className="hidden items-center gap-2 md:flex">
                        {user ? (
                            <>
                                <Link
                                    href={dashboardHref}
                                    className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-champagne-dark"
                                >
                                    <LayoutDashboard className="h-4 w-4" />
                                    Dashboard
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => router.post('/logout')}
                                    className="rounded-full px-4 py-2.5 text-sm font-semibold text-mocha transition hover:bg-beige hover:text-cocoa"
                                >
                                    Keluar
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-champagne-dark"
                            >
                                <LogIn className="h-4 w-4" />
                                Login
                            </Link>
                        )}
                    </div>

                    <button
                        type="button"
                        className="flex h-11 w-11 items-center justify-center rounded-full text-cocoa hover:bg-beige md:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label="Buka menu navigasi"
                    >
                        {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {menuOpen && (
                    <nav className="border-t border-beige bg-cream px-4 py-4 md:hidden">
                        <div className="flex flex-col gap-1">
                            <Link href="/" className={navLinkClass('/')} onClick={() => setMenuOpen(false)}>
                                Beranda
                            </Link>
                            <Link href="/venues" className={navLinkClass('/venues')} onClick={() => setMenuOpen(false)}>
                                Venue
                            </Link>
                            {user ? (
                                <>
                                    <Link
                                        href={dashboardHref}
                                        className="inline-flex items-center gap-2 rounded-full bg-cocoa px-4 py-2.5 text-sm font-semibold text-ivory"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        <LayoutDashboard className="h-4 w-4" />
                                        Dashboard
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => router.post('/logout')}
                                        className="rounded-full px-4 py-2.5 text-left text-sm font-semibold text-mocha hover:bg-beige"
                                    >
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 rounded-full bg-cocoa px-4 py-2.5 text-sm font-semibold text-ivory"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <LogIn className="h-4 w-4" />
                                    Login
                                </Link>
                            )}
                        </div>
                    </nav>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer id="kontak" className="bg-espresso text-ivory">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory/10 text-champagne">
                                <Landmark className="h-6 w-6" strokeWidth={1.5} />
                            </span>
                            <span className="leading-tight">
                                <span className="block font-display text-lg font-semibold">Event Venue</span>
                                <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-champagne">
                                    Booking System
                                </span>
                            </span>
                        </div>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
                            Platform pemesanan venue acara yang elegan — temukan
                            ballroom, warehouse, dan ruang pertemuan terbaik,
                            lalu ajukan booking dalam beberapa langkah.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-champagne">
                            Jelajahi
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li>
                                <Link href="/" className="text-ivory/80 transition hover:text-ivory">
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link href="/venues" className="text-ivory/80 transition hover:text-ivory">
                                    Katalog Venue
                                </Link>
                            </li>
                            <li>
                                <Link href={user ? dashboardHref : '/login'} className="text-ivory/80 transition hover:text-ivory">
                                    {user ? 'Dashboard Saya' : 'Login Customer'}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-champagne">
                            Kontak
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                            Tim kami siap membantu Anda menemukan venue yang
                            sesuai dengan kebutuhan acara. Jelajahi katalog,
                            pelajari fasilitas dan jadwal, lalu ajukan
                            pemesanan Anda.
                        </p>
                        <Link
                            href="/venues"
                            className="mt-5 inline-flex rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-espresso transition hover:bg-ivory"
                        >
                            Lihat Semua Venue
                        </Link>
                    </div>
                </div>

                <div className="border-t border-ivory/10">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ivory/50 sm:flex-row sm:px-6 lg:px-8">
                        <p>&copy; {new Date().getFullYear()} Event Venue Booking System.</p>
                        <p>Pembayaran dilakukan langsung di lokasi venue.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
