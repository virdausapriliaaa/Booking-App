import { Link, router, usePage } from '@inertiajs/react';
import { Landmark, LayoutDashboard, LogOut } from 'lucide-react';

export default function CustomerLayout({ children }) {
    const { url, props } = usePage();
    const user = props.auth?.user ?? null;

    const isActive = (path) => url === path || url.startsWith(`${path}?`);

    const linkClass = (path) =>
        `rounded-full px-4 py-2 text-sm font-semibold transition ${
            isActive(path) ? 'bg-cocoa text-ivory' : 'text-cocoa hover:bg-beige'
        }`;

    return (
        <div className="min-h-screen bg-ivory font-sans text-cocoa antialiased">
            <header className="sticky top-0 z-40 border-b border-beige bg-cream/90 backdrop-blur">
                <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex shrink-0 items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cocoa text-champagne">
                            <Landmark className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="hidden font-display text-lg font-semibold leading-tight sm:block">
                            Event Venue
                        </span>
                    </Link>

                    <nav className="flex items-center gap-1 overflow-x-auto">
                        <Link href="/customer/dashboard" className={linkClass('/customer/dashboard')}>
                            <span className="inline-flex items-center gap-2 whitespace-nowrap">
                                <LayoutDashboard className="h-4 w-4" />
                                Dashboard
                            </span>
                        </Link>
                        <Link href="/venues" className={linkClass('/venues')}>
                            <span className="whitespace-nowrap">Katalog Venue</span>
                        </Link>
                        <Link href="/" className={linkClass('/')}>
                            <span className="whitespace-nowrap">Beranda</span>
                        </Link>
                    </nav>

                    <div className="flex shrink-0 items-center gap-3">
                        <div className="hidden text-right leading-tight md:block">
                            <p className="text-sm font-semibold">{user?.name}</p>
                            <p className="text-xs text-mocha">{user?.email}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            className="inline-flex items-center gap-2 rounded-full bg-cocoa px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-champagne-dark"
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="hidden sm:inline">Keluar</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                {children}
            </main>
        </div>
    );
}
