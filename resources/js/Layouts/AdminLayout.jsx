import { Link, router, usePage } from '@inertiajs/react';
import { Globe, Landmark, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function AdminLayout({ children, title = 'Dashboard Admin' }) {
    const { url, props } = usePage();
    const user = props.auth?.user ?? null;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isDashboardActive = url === '/admin';

    const sidebarContent = (
        <div className="flex h-full flex-col">
            <Link
                href="/admin"
                className="flex items-center gap-3 px-6 pb-8 pt-7"
                onClick={() => setSidebarOpen(false)}
            >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory/10 text-champagne">
                    <Landmark className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <span className="leading-tight">
                    <span className="block font-display text-lg font-semibold text-ivory">
                        Admin Panel
                    </span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-champagne">
                        Event Venue
                    </span>
                </span>
            </Link>

            <nav className="flex-1 space-y-6 px-4">
                <div>
                    <p className="px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ivory/40">
                        Menu Utama
                    </p>
                    <Link
                        href="/admin"
                        onClick={() => setSidebarOpen(false)}
                        className={`mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                            isDashboardActive
                                ? 'bg-champagne text-espresso'
                                : 'text-ivory/80 hover:bg-ivory/10 hover:text-ivory'
                        }`}
                    >
                        <LayoutDashboard className="h-5 w-5" />
                        Dashboard
                    </Link>
                </div>

                <div>
                    <p className="px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ivory/40">
                        Website
                    </p>
                    <Link
                        href="/"
                        onClick={() => setSidebarOpen(false)}
                        className="mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory"
                    >
                        <Globe className="h-5 w-5" />
                        Lihat Website
                    </Link>
                </div>
            </nav>

            <div className="border-t border-ivory/10 px-6 py-5">
                <p className="truncate text-sm font-semibold text-ivory">{user?.name}</p>
                <p className="truncate text-xs text-ivory/50">{user?.email}</p>
                <button
                    type="button"
                    onClick={() => router.post('/logout')}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory/10 px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-ivory/20"
                >
                    <LogOut className="h-4 w-4" />
                    Keluar
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-ivory font-sans text-cocoa antialiased">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 bg-espresso lg:block">
                {sidebarContent}
            </aside>

            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Tutup menu admin"
                        className="absolute inset-0 bg-espresso/60 backdrop-blur-sm"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="absolute inset-y-0 left-0 w-72 bg-espresso shadow-2xl">
                        {sidebarContent}
                    </aside>
                </div>
            )}

            <div className="flex min-h-screen flex-col lg:pl-72">
                <header className="sticky top-0 z-30 border-b border-beige bg-cream/90 backdrop-blur">
                    <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-10">
                        <button
                            type="button"
                            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-beige lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Buka menu admin"
                        >
                            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne-dark">
                                Panel Admin
                            </p>
                            <h1 className="font-display text-xl font-semibold leading-tight">
                                {title}
                            </h1>
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
