import { Head, Link, usePage, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    BadgeCheck,
    Building2,
    CalendarDays,
    Check,
    Clock3,
    Copy,
    LogIn,
    MapPin,
    PackagePlus,
    Ruler,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import {
    WEEKDAYS_ID,
    formatDateId,
    formatRupiah,
    formatTime,
} from '../../utils/format';

const EVENT_CATEGORIES = [
    'Wedding',
    'Engagement',
    'Birthday',
    'Seminar',
    'Corporate',
    'Gathering',
    'Graduation',
    'Exhibition',
    'Workshop',
    'Other',
];

const inputClass =
    'mt-2 w-full rounded-xl border border-ivory/20 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition focus:border-champagne focus:ring-2 focus:ring-champagne/30';

const today = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

export default function Show({ venue }) {
    const { props } = usePage();
    const user = props.auth?.user ?? null;

    const primaryIndex = Math.max(
        venue.images.findIndex((image) => image.is_primary),
        0,
    );

    const [selectedIndex, setSelectedIndex] = useState(primaryIndex);
    const selectedImage = venue.images[selectedIndex] ?? null;

    const bookingForm = useForm({
        venue_id: venue.id,
        event_category: '',
        event_date: '',
        start_time: '',
        end_time: '',
        guest_count: 1,
        addon_ids: [],
        notes: '',
    });

    const scheduleByDay = WEEKDAYS_ID.map((dayName, dayIndex) => ({
        dayName,
        schedule:
            venue.schedules.find(
                (item) => item.day_of_week === dayIndex,
            ) ?? null,
    }));

    const selectedAddons = venue.addons.filter((addon) =>
        bookingForm.data.addon_ids.includes(addon.id),
    );

    const addonsTotal = selectedAddons.reduce(
        (total, addon) => total + Number(addon.price),
        0,
    );

    const totalPrice = Number(venue.price) + addonsTotal;

    const toggleAddon = (addonId) => {
        const current = bookingForm.data.addon_ids;

        bookingForm.setData(
            'addon_ids',
            current.includes(addonId)
                ? current.filter((id) => id !== addonId)
                : [...current, addonId],
        );
    };

    const submitBooking = (event) => {
        event.preventDefault();

        bookingForm.post('/bookings');
    };

    return (
        <PublicLayout>
            <Head title={venue.name} />

            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                <Link
                    href="/venues"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-champagne-dark transition hover:text-cocoa"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke Katalog
                </Link>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                    <div>
                        {/* Gallery */}
                        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-beige via-latte to-champagne/40 shadow-[0_16px_50px_rgba(62,44,34,0.12)]">
                            {selectedImage ? (
                                <img
                                    src={selectedImage.url}
                                    alt={selectedImage.alt_text || venue.name}
                                    className="aspect-[16/10] w-full object-cover"
                                />
                            ) : (
                                <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 text-mocha">
                                    <Building2 className="h-16 w-16" strokeWidth={1} />
                                    <p className="font-display text-2xl font-semibold">
                                        {venue.name}
                                    </p>
                                    <p className="text-sm">
                                        Foto venue akan tampil di sini setelah admin mengunggahnya.
                                    </p>
                                </div>
                            )}
                        </div>

                        {venue.images.length > 1 && (
                            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                                {venue.images.map((image, index) => (
                                    <button
                                        key={image.id}
                                        type="button"
                                        onClick={() => setSelectedIndex(index)}
                                        className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl transition ${
                                            index === selectedIndex
                                                ? 'ring-4 ring-champagne'
                                                : 'opacity-75 hover:opacity-100'
                                        }`}
                                        aria-label={`Tampilkan foto ${index + 1}`}
                                    >
                                        <img
                                            src={image.url}
                                            alt={image.alt_text || `${venue.name} foto ${index + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                        {image.is_primary && (
                                            <span className="absolute bottom-1 left-1 rounded-full bg-cocoa/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ivory">
                                                Utama
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Description */}
                        <div className="mt-10">
                            {venue.category && (
                                <span className="rounded-full bg-beige px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-dark">
                                    {venue.category.name}
                                </span>
                            )}

                            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                                {venue.name}
                            </h1>

                            <p className="mt-3 flex items-start gap-2 text-mocha">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                                <span>
                                    {venue.address}
                                    <span className="block text-sm">
                                        {venue.location}
                                    </span>
                                </span>
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-medium ring-1 ring-cocoa/10">
                                    <Users className="h-4 w-4 text-champagne-dark" />
                                    Kapasitas {venue.capacity} tamu
                                </span>

                                {venue.area && (
                                    <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-medium ring-1 ring-cocoa/10">
                                        <Ruler className="h-4 w-4 text-champagne-dark" />
                                        {venue.area} m²
                                    </span>
                                )}

                                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-medium ring-1 ring-cocoa/10">
                                    <BadgeCheck className="h-4 w-4 text-champagne-dark" />
                                    Venue Aktif
                                </span>
                            </div>

                            <h2 className="mt-10 font-display text-2xl font-semibold">
                                Tentang Venue
                            </h2>

                            {venue.description ? (
                                <p className="mt-3 whitespace-pre-line leading-relaxed text-mocha">
                                    {venue.description}
                                </p>
                            ) : (
                                <p className="mt-3 text-mocha">
                                    Deskripsi venue belum ditambahkan oleh admin.
                                </p>
                            )}
                        </div>

                        {/* Facilities */}
                        <div className="mt-10">
                            <h2 className="font-display text-2xl font-semibold">
                                Fasilitas
                            </h2>

                            {venue.facilities.length > 0 ? (
                                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {venue.facilities.map((facility) => (
                                        <li
                                            key={facility.id}
                                            className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 ring-1 ring-cocoa/5"
                                        >
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-beige text-champagne-dark">
                                                <Check className="h-4 w-4" />
                                            </span>
                                            <span className="font-medium">
                                                {facility.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-3 text-mocha">
                                    Fasilitas belum diatur oleh admin.
                                </p>
                            )}
                        </div>

                        {/* Schedule */}
                        <div className="mt-10 grid gap-6 lg:grid-cols-2">
                            <div className="rounded-3xl bg-cream p-6 ring-1 ring-cocoa/5">
                                <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                                    <Clock3 className="h-5 w-5 text-champagne-dark" />
                                    Jam Operasional
                                </h2>

                                {venue.schedules.length > 0 ? (
                                    <ul className="mt-4 divide-y divide-beige">
                                        {scheduleByDay.map(({ dayName, schedule }) => (
                                            <li
                                                key={dayName}
                                                className="flex items-center justify-between py-2.5 text-sm"
                                            >
                                                <span className="font-medium">
                                                    {dayName}
                                                </span>

                                                {schedule && !schedule.is_closed ? (
                                                    <span className="text-mocha">
                                                        {formatTime(schedule.open_time)} – {formatTime(schedule.close_time)}
                                                    </span>
                                                ) : (
                                                    <span className="font-semibold text-rose-700">
                                                        Tutup
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="mt-3 text-sm text-mocha">
                                        Jadwal operasional belum diatur oleh admin.
                                    </p>
                                )}
                            </div>

                            <div className="rounded-3xl bg-cream p-6 ring-1 ring-cocoa/5">
                                <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                                    <CalendarDays className="h-5 w-5 text-champagne-dark" />
                                    Ketersediaan Terdekat
                                </h2>

                                <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-taupe">
                                    Tanggal Telah Terkonfirmasi
                                </h3>

                                {venue.booked_dates.length > 0 ? (
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {venue.booked_dates.map((date) => (
                                            <span
                                                key={date}
                                                className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-800 ring-1 ring-rose-100"
                                            >
                                                {formatDateId(date)}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="mt-2 text-sm text-mocha">
                                        Tidak ada tanggal terkonfirmasi mendatang.
                                    </p>
                                )}

                                <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-taupe">
                                    Tanggal Diblokir Admin
                                </h3>

                                {venue.blocked_dates.length > 0 ? (
                                    <ul className="mt-2 space-y-2 text-sm">
                                        {venue.blocked_dates.map((blocked) => (
                                            <li
                                                key={blocked.id}
                                                className="flex items-start justify-between gap-3 rounded-2xl bg-beige/70 px-3.5 py-2.5"
                                            >
                                                <span className="font-medium">
                                                    {formatDateId(blocked.date)}
                                                </span>

                                                <span className="text-right text-mocha">
                                                    {blocked.start_time
                                                        ? `${formatTime(blocked.start_time)} – ${formatTime(blocked.end_time)}`
                                                        : 'Satu hari penuh'}

                                                    {blocked.reason && (
                                                        <span className="block text-xs">
                                                            {blocked.reason}
                                                        </span>
                                                    )}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="mt-2 text-sm text-mocha">
                                        Tidak ada tanggal yang diblokir mendatang.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Booking panel */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <div
                            id="booking"
                            className="rounded-[2rem] bg-espresso p-7 text-ivory shadow-[0_20px_50px_rgba(43,29,22,0.35)]"
                        >
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-champagne">
                                Harga Sewa
                            </p>

                            <p className="mt-2 font-display text-4xl font-semibold">
                                {formatRupiah(venue.price)}
                            </p>

                            <p className="mt-1 text-sm text-ivory/60">
                                Flat per booking, belum termasuk paket tambahan.
                            </p>

                            <div className="mt-6 space-y-3 border-t border-ivory/10 pt-6 text-sm">
                                <p className="flex items-center gap-2.5">
                                    <Users className="h-4 w-4 text-champagne" />
                                    Kapasitas hingga {venue.capacity} tamu
                                </p>

                                <p className="flex items-center gap-2.5">
                                    <MapPin className="h-4 w-4 text-champagne" />
                                    {venue.location}
                                </p>

                                <p className="flex items-center gap-2.5">
                                    <Copy className="h-4 w-4 text-champagne" />
                                    Pembayaran langsung di lokasi venue
                                </p>
                            </div>

                            {!user ? (
                                <>
                                    <Link
                                        href="/login"
                                        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-champagne px-6 py-3.5 font-semibold text-espresso transition hover:bg-ivory"
                                    >
                                        <LogIn className="h-5 w-5" />
                                        Login untuk Booking
                                    </Link>

                                    <p className="mt-3 text-center text-xs leading-relaxed text-ivory/55">
                                        Pengunjung dapat melihat venue tanpa akun.
                                        Akun customer diperlukan untuk mengajukan booking.
                                    </p>
                                </>
                            ) : user.role === 'admin' ? (
                                <div className="mt-7 rounded-3xl bg-ivory/10 p-5 text-sm leading-relaxed ring-1 ring-ivory/10">
                                    <p className="font-semibold">
                                        Anda masuk sebagai admin.
                                    </p>

                                    <p className="mt-1 text-ivory/70">
                                        Pengajuan booking dilakukan oleh akun customer.
                                    </p>

                                    <Link
                                        href="/admin"
                                        className="mt-4 inline-flex rounded-full bg-champagne px-5 py-2.5 font-semibold text-espresso transition hover:bg-ivory"
                                    >
                                        Buka Panel Admin
                                    </Link>
                                </div>
                            ) : (
                                <form
                                    onSubmit={submitBooking}
                                    className="mt-7 space-y-5"
                                >
                                    <div className="border-t border-ivory/10 pt-6">
                                        <h2 className="font-display text-2xl font-semibold">
                                            Formulir Booking
                                        </h2>

                                        <p className="mt-2 text-xs leading-relaxed text-ivory/60">
                                            Lengkapi informasi acara untuk mengajukan
                                            pemesanan venue.
                                        </p>
                                    </div>

                                    {/* Event category */}
                                    <div>
                                        <label className="text-sm font-semibold">
                                            Kategori Acara *
                                        </label>

                                        <select
                                            value={bookingForm.data.event_category}
                                            onChange={(event) =>
                                                bookingForm.setData(
                                                    'event_category',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass}
                                            required
                                        >
                                            <option value="">
                                                Pilih kategori acara
                                            </option>

                                            {EVENT_CATEGORIES.map((category) => (
                                                <option
                                                    key={category}
                                                    value={category}
                                                >
                                                    {category}
                                                </option>
                                            ))}
                                        </select>

                                        {bookingForm.errors.event_category && (
                                            <p className="mt-1 text-xs text-rose-300">
                                                {bookingForm.errors.event_category}
                                            </p>
                                        )}
                                    </div>

                                    {/* Event date */}
                                    <div>
                                        <label className="text-sm font-semibold">
                                            Tanggal Acara *
                                        </label>

                                        <input
                                            type="date"
                                            min={today()}
                                            value={bookingForm.data.event_date}
                                            onChange={(event) =>
                                                bookingForm.setData(
                                                    'event_date',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass}
                                            required
                                        />

                                        {bookingForm.errors.event_date && (
                                            <p className="mt-1 text-xs text-rose-300">
                                                {bookingForm.errors.event_date}
                                            </p>
                                        )}
                                    </div>

                                    {/* Event time */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-sm font-semibold">
                                                Jam Mulai *
                                            </label>

                                            <input
                                                type="time"
                                                value={bookingForm.data.start_time}
                                                onChange={(event) =>
                                                    bookingForm.setData(
                                                        'start_time',
                                                        event.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                                required
                                            />

                                            {bookingForm.errors.start_time && (
                                                <p className="mt-1 text-xs text-rose-300">
                                                    {bookingForm.errors.start_time}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="text-sm font-semibold">
                                                Jam Selesai *
                                            </label>

                                            <input
                                                type="time"
                                                value={bookingForm.data.end_time}
                                                onChange={(event) =>
                                                    bookingForm.setData(
                                                        'end_time',
                                                        event.target.value,
                                                    )
                                                }
                                                className={inputClass}
                                                required
                                            />

                                            {bookingForm.errors.end_time && (
                                                <p className="mt-1 text-xs text-rose-300">
                                                    {bookingForm.errors.end_time}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Guest count */}
                                    <div>
                                        <label className="text-sm font-semibold">
                                            Jumlah Tamu *
                                        </label>

                                        <input
                                            type="number"
                                            min="1"
                                            max={venue.capacity}
                                            value={bookingForm.data.guest_count}
                                            onChange={(event) =>
                                                bookingForm.setData(
                                                    'guest_count',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass}
                                            required
                                        />

                                        <p className="mt-1 text-xs text-ivory/50">
                                            Maksimal {venue.capacity} tamu.
                                        </p>

                                        {bookingForm.errors.guest_count && (
                                            <p className="mt-1 text-xs text-rose-300">
                                                {bookingForm.errors.guest_count}
                                            </p>
                                        )}
                                    </div>

                                    {/* Add-ons */}
                                    <div>
                                        <label className="text-sm font-semibold">
                                            Paket Tambahan
                                        </label>

                                        {venue.addons.length > 0 ? (
                                            <div className="mt-3 space-y-3">
                                                {venue.addons.map((addon) => {
                                                    const checked =
                                                        bookingForm.data.addon_ids.includes(
                                                            addon.id,
                                                        );

                                                    return (
                                                        <label
                                                            key={addon.id}
                                                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition ${
                                                                checked
                                                                    ? 'border-champagne bg-champagne/10'
                                                                    : 'border-ivory/10 bg-ivory/5 hover:bg-ivory/10'
                                                            }`}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={checked}
                                                                onChange={() =>
                                                                    toggleAddon(addon.id)
                                                                }
                                                                className="mt-1 h-4 w-4 accent-champagne"
                                                            />

                                                            <span className="min-w-0 flex-1">
                                                                <span className="block text-sm font-semibold">
                                                                    {addon.name}
                                                                </span>

                                                                {addon.description && (
                                                                    <span className="mt-1 block text-xs text-ivory/55">
                                                                        {addon.description}
                                                                    </span>
                                                                )}

                                                                <span className="mt-1 block text-sm font-bold text-champagne">
                                                                    {formatRupiah(addon.price)}
                                                                </span>
                                                            </span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <p className="mt-2 text-xs text-ivory/55">
                                                Tidak ada paket tambahan untuk venue ini.
                                            </p>
                                        )}

                                        {bookingForm.errors.addon_ids && (
                                            <p className="mt-1 text-xs text-rose-300">
                                                {bookingForm.errors.addon_ids}
                                            </p>
                                        )}
                                    </div>

                                    {/* Notes */}
                                    <div>
                                        <label className="text-sm font-semibold">
                                            Catatan Tambahan
                                        </label>

                                        <textarea
                                            rows="3"
                                            value={bookingForm.data.notes}
                                            onChange={(event) =>
                                                bookingForm.setData(
                                                    'notes',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder="Tuliskan kebutuhan khusus acara..."
                                            className={inputClass}
                                        />

                                        {bookingForm.errors.notes && (
                                            <p className="mt-1 text-xs text-rose-300">
                                                {bookingForm.errors.notes}
                                            </p>
                                        )}
                                    </div>

                                    {/* Price summary */}
                                    <div className="rounded-2xl border border-champagne/30 bg-ivory/5 p-4">
                                        <p className="text-xs font-bold uppercase tracking-wider text-champagne">
                                            Ringkasan Biaya
                                        </p>

                                        <div className="mt-3 space-y-2 text-sm">
                                            <div className="flex justify-between gap-3">
                                                <span className="text-ivory/65">
                                                    Harga venue
                                                </span>
                                                <span>
                                                    {formatRupiah(venue.price)}
                                                </span>
                                            </div>

                                            <div className="flex justify-between gap-3">
                                                <span className="text-ivory/65">
                                                    Paket tambahan
                                                </span>
                                                <span>
                                                    {formatRupiah(addonsTotal)}
                                                </span>
                                            </div>

                                            <div className="flex justify-between gap-3 border-t border-ivory/15 pt-3 font-bold">
                                                <span>Total estimasi</span>
                                                <span className="text-champagne">
                                                    {formatRupiah(totalPrice)}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="mt-3 text-[11px] leading-relaxed text-ivory/50">
                                            Total akhir akan dihitung dan diverifikasi
                                            kembali oleh sistem.
                                        </p>
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={bookingForm.processing}
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-champagne px-6 py-4 font-bold text-espresso transition hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {bookingForm.processing
                                            ? 'Mengirim Pengajuan...'
                                            : 'Ajukan Booking'}
                                    </button>

                                    <p className="text-center text-xs leading-relaxed text-ivory/55">
                                        Booking akan berstatus menunggu persetujuan
                                        admin. Pembayaran dilakukan langsung di lokasi.
                                    </p>
                                </form>
                            )}
                        </div>

                        {/* Add-on information */}
                        <div className="mt-6 rounded-[2rem] bg-cream p-7 ring-1 ring-cocoa/5">
                            <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                                <PackagePlus className="h-5 w-5 text-champagne-dark" />
                                Paket Tambahan
                            </h2>

                            {venue.addons.length > 0 ? (
                                <ul className="mt-4 divide-y divide-beige">
                                    {venue.addons.map((addon) => (
                                        <li key={addon.id} className="py-4">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <p className="font-semibold">
                                                        {addon.name}
                                                    </p>

                                                    {addon.description && (
                                                        <p className="mt-0.5 text-sm leading-relaxed text-mocha">
                                                            {addon.description}
                                                        </p>
                                                    )}
                                                </div>

                                                <p className="whitespace-nowrap font-bold text-champagne-dark">
                                                    {formatRupiah(addon.price)}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-3 text-sm text-mocha">
                                    Belum ada paket tambahan aktif untuk venue ini.
                                </p>
                            )}

                            <p className="mt-2 border-t border-beige pt-4 text-xs leading-relaxed text-taupe">
                                Paket tambahan dapat dipilih pada formulir booking.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </PublicLayout>
    );
}
