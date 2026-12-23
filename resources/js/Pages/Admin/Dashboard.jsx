import { Head, Link } from '@inertiajs/react';
import {
    Building2,
    CalendarCheck2,
    CalendarDays,
    CheckCircle2,
    Clock3,
    MailWarning,
    SearchX,
    Users,
    Wallet,
    XCircle,
} from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';
import StatusBadge from '../../components/StatusBadge';
import { formatDateId, formatRupiah } from '../../utils/format';

export default function Dashboard({ summary, recentBookings = [] }) {
    const cards = [
        {
            label: 'Total Venue',
            value: summary.total_venues,
            hint: `${summary.active_venues} aktif terbit`,
            icon: Building2,
        },
        {
            label: 'Total Customer',
            value: summary.total_customers,
            hint: 'Akun customer terdaftar',
            icon: Users,
        },
        {
            label: 'Booking Pending',
            value: summary.pending_bookings,
            hint: 'Menunggu persetujuan admin',
            icon: Clock3,
        },
        {
            label: 'Booking Confirmed',
            value: summary.confirmed_bookings,
            hint: 'Jadwal terkonfirmasi',
            icon: CalendarCheck2,
        },
        {
            label: 'Pembayaran Tercatat Lunas',
            value: formatRupiah(summary.recorded_payments_total),
            hint: `${summary.unpaid_payments} pembayaran masih unpaid`,
            icon: Wallet,
            small: true,
        },
        {
            label: 'Pesan Belum Dibaca',
            value: summary.unread_messages,
            hint: 'Dari formulir kontak website',
            icon: MailWarning,
        },
    ];

    const statusDistribution = [
        { label: 'Pending', value: summary.pending_bookings, barClass: 'bg-amber-500' },
        { label: 'Confirmed', value: summary.confirmed_bookings, barClass: 'bg-emerald-600' },
        { label: 'Rejected', value: summary.rejected_bookings, barClass: 'bg-rose-600' },
        { label: 'Completed', value: summary.completed_bookings, barClass: 'bg-sky-600' },
        { label: 'Cancelled', value: summary.cancelled_bookings, barClass: 'bg-stone-500' },
    ];
    const totalBookings = Math.max(summary.total_bookings, 1);

    return (
        <AdminLayout title="Ringkasan">
            <Head title="Dashboard Admin" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="font-display text-3xl font-semibold">Ringkasan Sistem</h2>
                    <p className="mt-2 max-w-2xl text-mocha">
                        Gambaran venue, customer, booking, dan pembayaran
                        tercatat di Event Venue Booking System.
                    </p>
                </div>
                <Link
                    href="/venues"
                    className="rounded-full bg-cocoa px-6 py-3 font-semibold text-ivory transition hover:bg-champagne-dark"
                >
                    Lihat Website Publik
                </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <article key={card.label} className="rounded-3xl bg-cream p-6 ring-1 ring-cocoa/5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-beige text-champagne-dark">
                            <card.icon className="h-5 w-5" />
                        </span>
                        <p className={`mt-4 font-display font-semibold ${card.small ? 'text-2xl' : 'text-3xl'}`}>
                            {card.value}
                        </p>
                        <p className="mt-1 text-sm font-semibold">{card.label}</p>
                        <p className="mt-0.5 text-sm text-mocha">{card.hint}</p>
                    </article>
                ))}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
                <section className="overflow-hidden rounded-3xl bg-cream ring-1 ring-cocoa/5">
                    <div className="border-b border-beige px-6 py-5">
                        <h3 className="font-display text-2xl font-semibold">Booking Terbaru</h3>
                        <p className="mt-1 text-sm text-mocha">
                            Pengajuan paling baru dari customer, termasuk yang menunggu persetujuan.
                        </p>
                    </div>

                    {recentBookings.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[720px] text-left text-sm">
                                <thead>
                                    <tr className="border-b border-beige bg-beige/50 text-xs uppercase tracking-[0.12em] text-mocha">
                                        <th className="px-6 py-4 font-bold">Booking</th>
                                        <th className="px-6 py-4 font-bold">Customer</th>
                                        <th className="px-6 py-4 font-bold">Total</th>
                                        <th className="px-6 py-4 font-bold">Status</th>
                                        <th className="px-6 py-4 font-bold">Pembayaran</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-beige">
                                    {recentBookings.map((booking) => (
                                        <tr key={booking.id} className="align-top transition hover:bg-ivory">
                                            <td className="px-6 py-4">
                                                <p className="font-mono text-xs font-semibold">{booking.booking_code}</p>
                                                <p className="mt-1 font-medium text-cocoa">{booking.venue_name}</p>
                                                <p className="text-mocha">{formatDateId(booking.event_date)}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-medium">{booking.customer_name}</p>
                                                <p className="text-mocha">{booking.customer_email}</p>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 font-bold">
                                                {formatRupiah(booking.total_price)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={booking.status} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={booking.payment_status} type="payment" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="px-6 py-14 text-center">
                            <SearchX className="mx-auto h-11 w-11 text-taupe" strokeWidth={1.25} />
                            <p className="mt-4 font-medium text-mocha">
                                Belum ada pengajuan booking masuk.
                            </p>
                            <p className="mt-1 text-sm text-taupe">
                                Pengajuan dari customer akan langsung tampil di sini untuk ditinjau.
                            </p>
                        </div>
                    )}
                </section>

                <section className="rounded-3xl bg-espresso p-7 text-ivory">
                    <h3 className="font-display text-2xl font-semibold">Distribusi Status Booking</h3>
                    <p className="mt-1 text-sm text-ivory/60">
                        Dari total {summary.total_bookings} booking yang tercatat.
                    </p>

                    <ul className="mt-6 space-y-5">
                        {statusDistribution.map((item) => (
                            <li key={item.label}>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="font-medium">{item.label}</span>
                                    <span className="font-bold">{item.value}</span>
                                </div>
                                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ivory/10">
                                    <div
                                        className={`h-full rounded-full ${item.barClass}`}
                                        style={{ width: `${Math.round((item.value / totalBookings) * 100)}%` }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 space-y-3 border-t border-ivory/10 pt-6 text-sm text-ivory/75">
                        <p className="flex items-center gap-2.5">
                            <Clock3 className="h-4 w-4 text-champagne" />
                            {summary.pending_bookings} booking menunggu persetujuan admin.
                        </p>
                        <p className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-champagne" />
                            {summary.confirmed_bookings} booking telah mengunci jadwal venue.
                        </p>
                        <p className="flex items-center gap-2.5">
                            <CalendarDays className="h-4 w-4 text-champagne" />
                            {summary.completed_bookings} acara selesai, {summary.rejected_bookings} ditolak, {summary.cancelled_bookings} dibatalkan.
                        </p>
                        <p className="flex items-center gap-2.5">
                            <Wallet className="h-4 w-4 text-champagne" />
                            Total pembayaran lunas tercatat {formatRupiah(summary.recorded_payments_total)}.
                        </p>
                        <p className="flex items-center gap-2.5">
                            <XCircle className="h-4 w-4 text-champagne" />
                            {summary.unpaid_payments} pembayaran masih berstatus unpaid.
                        </p>
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
