import { Head, Link, usePage } from '@inertiajs/react';
import {
    CalendarCheck2,
    CalendarClock,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Clock3,
    SearchX,
    XCircle,
} from 'lucide-react';
import CustomerLayout from '../../Layouts/CustomerLayout';
import StatusBadge from '../../components/StatusBadge';
import { formatDateId, formatRupiah, formatTime } from '../../utils/format';

export default function Dashboard({ summary, history }) {
    const { props } = usePage();
    const user = props.auth?.user ?? null;

    const cards = [
        {
            label: 'Total Booking',
            value: summary.total_bookings,
            icon: CalendarDays,
        },
        {
            label: 'Menunggu Persetujuan',
            value: summary.pending,
            icon: Clock3,
        },
        {
            label: 'Booking Terkonfirmasi',
            value: summary.confirmed,
            icon: CalendarCheck2,
        },
        {
            label: 'Acara Mendatang',
            value: summary.upcoming_confirmed,
            icon: CalendarClock,
        },
        {
            label: 'Dibatalkan',
            value: summary.cancelled,
            icon: XCircle,
        },
    ];

    return (
        <CustomerLayout>
            <Head title="Dashboard Customer" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-champagne-dark">
                        Dashboard Customer
                    </p>
                    <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                        Halo, {user?.name}
                    </h1>
                    <p className="mt-2 max-w-xl text-mocha">
                        Pantau pengajuan booking, status persetujuan admin, dan
                        informasi pembayaran Anda di satu tempat.
                    </p>
                </div>
                <Link
                    href="/venues"
                    className="rounded-full bg-cocoa px-6 py-3 font-semibold text-ivory transition hover:bg-champagne-dark"
                >
                    Cari Venue Lain
                </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {cards.map((card) => (
                    <article
                        key={card.label}
                        className="rounded-3xl bg-cream p-6 ring-1 ring-cocoa/5"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-beige text-champagne-dark">
                            <card.icon className="h-5 w-5" />
                        </span>
                        <p className="mt-4 font-display text-3xl font-semibold">{card.value}</p>
                        <p className="mt-1 text-sm font-medium text-mocha">{card.label}</p>
                    </article>
                ))}
            </div>

            <section className="mt-10 overflow-hidden rounded-3xl bg-cream ring-1 ring-cocoa/5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-beige px-6 py-5">
                    <div>
                        <h2 className="font-display text-2xl font-semibold">Riwayat Booking</h2>
                        <p className="mt-1 text-sm text-mocha">
                            Menampilkan {history.total} pengajuan booking Anda.
                        </p>
                    </div>
                </div>

                {history.data.length > 0 ? (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[820px] text-left text-sm">
                                <thead>
                                    <tr className="border-b border-beige bg-beige/50 text-xs uppercase tracking-[0.12em] text-mocha">
                                        <th className="px-6 py-4 font-bold">Kode</th>
                                        <th className="px-6 py-4 font-bold">Venue & Acara</th>
                                        <th className="px-6 py-4 font-bold">Total</th>
                                        <th className="px-6 py-4 font-bold">Status Booking</th>
                                        <th className="px-6 py-4 font-bold">Pembayaran</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-beige">
                                    {history.data.map((booking) => (
                                        <tr key={booking.id} className="align-top transition hover:bg-ivory">
                                            <td className="px-6 py-4">
                                                <p className="font-mono text-xs font-semibold">{booking.booking_code}</p>
                                                <p className="mt-1 text-xs text-taupe">
                                                    Diajukan {formatDateId(booking.created_at)}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-cocoa">{booking.venue_name}</p>
                                                <p className="mt-1 text-mocha">
                                                    {formatDateId(booking.event_date)} · {formatTime(booking.start_time)}–{formatTime(booking.end_time)}
                                                </p>
                                                <p className="text-mocha">
                                                    {booking.guest_count} tamu · {booking.event_category}
                                                </p>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 font-bold">
                                                {formatRupiah(booking.total_price)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={booking.status} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={booking.payment?.status} type="payment" />
                                                {booking.payment && (
                                                    <p className="mt-1 text-xs text-mocha">
                                                        {formatRupiah(booking.payment.amount)}
                                                        {booking.payment.method ? ` · ${booking.payment.method}` : ''}
                                                    </p>
                                                )}
                                                <p className="mt-1 text-xs text-taupe">
                                                    Pembayaran langsung di lokasi venue.
                                                </p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {history.last_page > 1 && (
                            <nav className="flex flex-wrap items-center justify-center gap-2 border-t border-beige px-6 py-5" aria-label="Pagination riwayat booking">
                                {history.links.map((link, index) => {
                                    if (!link.url) {
                                        return (
                                            <span
                                                key={index}
                                                className="flex h-10 w-10 items-center justify-center rounded-full bg-beige text-taupe"
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    }

                                    const isPrevious = index === 0;
                                    const isNext = index === history.links.length - 1;

                                    return (
                                        <Link
                                            key={index}
                                            href={link.url}
                                            preserveScroll
                                            className={`flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition ${
                                                link.active
                                                    ? 'bg-cocoa text-ivory'
                                                    : 'bg-white text-cocoa ring-1 ring-cocoa/10 hover:bg-beige'
                                            }`}
                                        >
                                            {isPrevious ? (
                                                <ChevronLeft className="h-4 w-4" />
                                            ) : isNext ? (
                                                <ChevronRight className="h-4 w-4" />
                                            ) : (
                                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                            )}
                                        </Link>
                                    );
                                })}
                            </nav>
                        )}
                    </>
                ) : (
                    <div className="px-6 py-16 text-center">
                        <SearchX className="mx-auto h-12 w-12 text-taupe" strokeWidth={1.25} />
                        <h3 className="mt-4 font-display text-2xl font-semibold">
                            Belum ada riwayat booking
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-mocha">
                            Pengajuan booking Anda akan tampil di sini beserta
                            status persetujuan admin dan informasi pembayarannya.
                        </p>
                        <Link
                            href="/venues"
                            className="mt-6 inline-flex rounded-full bg-cocoa px-6 py-3 font-semibold text-ivory transition hover:bg-champagne-dark"
                        >
                            Jelajahi Katalog Venue
                        </Link>
                    </div>
                )}
            </section>
        </CustomerLayout>
    );
}
