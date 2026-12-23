import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    CalendarCheck2,
    CheckCircle2,
    MapPin,
    Search,
    ShieldCheck,
    Sparkles,
    Users,
    Wallet,
} from 'lucide-react';
import PublicLayout from '../Layouts/PublicLayout';
import VenueCard from '../components/VenueCard';

const categoryImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=85',
];

const getCategoryImage = (category, index) => {
    const name = `${category.name} ${category.slug}`.toLowerCase();

    if (name.includes('meeting') || name.includes('seminar')) {
        return categoryImages[1];
    }

    if (name.includes('exhibition')) {
        return categoryImages[2];
    }

    if (name.includes('corporate') || name.includes('gathering')) {
        return categoryImages[3];
    }

    return categoryImages[index % categoryImages.length];
};

export default function Home({
    featuredVenues = [],
    categories = [],
    stats = {},
}) {
    const searchForm = useForm({
        search: '',
        category: '',
    });

    const submitSearch = (event) => {
        event.preventDefault();

        searchForm.get('/venues', {
            preserveScroll: true,
        });
    };

    const features = [
        {
            icon: CalendarCheck2,
            title: 'Jadwal Terlindungi',
            description:
                'Tanggal yang sudah terkonfirmasi terkunci otomatis sehingga venue tidak mengalami booking ganda.',
        },
        {
            icon: ShieldCheck,
            title: 'Persetujuan Admin',
            description:
                'Setiap pengajuan booking diperiksa terlebih dahulu oleh admin sebelum dikonfirmasi.',
        },
        {
            icon: Wallet,
            title: 'Bayar di Lokasi',
            description:
                'Pembayaran dilakukan langsung di venue dan dicatat oleh admin secara resmi.',
        },
    ];

    const steps = [
        {
            icon: Search,
            title: 'Temukan Venue',
            description:
                'Cari berdasarkan nama, kategori, lokasi, kapasitas, dan rentang harga.',
        },
        {
            icon: CalendarCheck2,
            title: 'Ajukan Booking',
            description:
                'Login sebagai customer, pilih tanggal acara, dan tentukan fasilitas tambahan.',
        },
        {
            icon: CheckCircle2,
            title: 'Konfirmasi Admin',
            description:
                'Admin memeriksa ketersediaan jadwal dan menyetujui atau menolak pengajuan.',
        },
        {
            icon: Wallet,
            title: 'Bayar di Lokasi',
            description:
                'Lakukan pembayaran langsung di venue setelah booking disetujui.',
        },
    ];

    return (
        <PublicLayout>
            <Head title="Beranda" />

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-espresso text-ivory">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=90"
                        alt="Convention hall modern untuk berbagai acara"
                        className="h-full w-full object-cover opacity-25"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/95 to-espresso/55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/20" />
                </div>

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-10 bg-champagne" />

                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-champagne">
                                Event Venue Booking System
                            </p>
                        </div>

                        <h1 className="mt-7 max-w-3xl font-display text-5xl font-semibold leading-[1.08] sm:text-6xl lg:text-7xl">
                            Temukan ruang acara yang{' '}
                            <span className="text-champagne">sempurna</span>{' '}
                            untuk setiap momen.
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-ivory/75 sm:text-lg">
                            Temukan ballroom, gedung pertemuan, auditorium,
                            dan ruang acara modern untuk berbagai kebutuhan.
                            Pilih venue yang tepat untuk acara istimewa Anda.
                        </p>

                        <form
                            onSubmit={submitSearch}
                            className="mt-9 flex max-w-2xl flex-col gap-2 rounded-3xl bg-cream p-3 shadow-2xl sm:flex-row sm:items-center sm:rounded-full"
                        >
                            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full px-4 py-2">
                                <Search className="h-5 w-5 shrink-0 text-champagne-dark" />

                                <span className="sr-only">Cari venue</span>

                                <input
                                    type="text"
                                    value={searchForm.data.search}
                                    onChange={(event) =>
                                        searchForm.setData(
                                            'search',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Cari nama venue atau lokasi..."
                                    className="w-full bg-transparent text-cocoa outline-none placeholder:text-taupe"
                                />
                            </label>

                            <label className="hidden sm:block">
                                <span className="sr-only">Kategori venue</span>

                                <select
                                    value={searchForm.data.category}
                                    onChange={(event) =>
                                        searchForm.setData(
                                            'category',
                                            event.target.value,
                                        )
                                    }
                                    className="max-w-40 rounded-full bg-transparent px-3 py-3 text-sm font-medium text-cocoa outline-none"
                                >
                                    <option value="">Semua Kategori</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.slug}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-7 py-3.5 text-sm font-semibold text-ivory transition hover:bg-champagne-dark"
                            >
                                Cari Venue
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </form>

                        <div className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-ivory/15 pt-7">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/50 sm:text-xs">
                                    Venue Aktif
                                </p>

                                <p className="mt-2 font-display text-3xl font-semibold">
                                    {stats.venues_count ?? 0}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/50 sm:text-xs">
                                    Kategori
                                </p>

                                <p className="mt-2 font-display text-3xl font-semibold">
                                    {stats.categories_count ?? 0}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/50 sm:text-xs">
                                    Acara Mendatang
                                </p>

                                <p className="mt-2 font-display text-3xl font-semibold">
                                    {stats.upcoming_confirmed_bookings ?? 0}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* HERO IMAGE */}
                    <div className="relative hidden lg:block">
                        <div className="relative ml-auto max-w-md">
                            <div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] border border-champagne/40" />

                            <img
                                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=90"
                                alt="Interior ruang pertemuan modern"
                                className="relative h-[510px] w-full rounded-[2rem] object-cover shadow-2xl"
                            />

                            <div className="absolute -bottom-7 -left-12 max-w-xs rounded-2xl bg-cream p-5 text-cocoa shadow-xl">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-champagne-dark">
                                        <Sparkles className="h-5 w-5" />
                                    </span>

                                    <div>
                                        <p className="font-display text-lg font-semibold">
                                            Make It Memorable
                                        </p>

                                        <p className="text-xs text-mocha">
                                            Ruang istimewa untuk setiap acara
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
                <div className="flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-dark">
                            Jelajahi Berdasarkan Kategori
                        </p>

                        <h2 className="mt-3 font-display text-3xl font-semibold text-cocoa sm:text-4xl">
                            Temukan Venue Pilihan
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-mocha">
                            Beragam pilihan gedung dan ruang untuk seminar,
                            konferensi, gathering, ulang tahun, dan berbagai
                            acara spesial lainnya.
                        </p>
                    </div>

                    <Link
                        href="/venues"
                        className="inline-flex items-center gap-2 font-semibold text-champagne-dark transition hover:text-cocoa"
                    >
                        Lihat Semua Venue
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {categories.length > 0 ? (
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {categories.map((category, index) => (
                            <Link
                                key={category.id}
                                href={`/venues?category=${encodeURIComponent(category.slug)}`}
                                className="group relative overflow-hidden rounded-3xl bg-cocoa"
                            >
                                <img
                                    src={getCategoryImage(category, index)}
                                    alt={`Venue kategori ${category.name}`}
                                    loading="lazy"
                                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                                    <p className="text-xs text-champagne">
                                        {category.venues_count ?? 0} venue tersedia
                                    </p>

                                    <h3 className="mt-2 font-display text-2xl font-semibold">
                                        {category.name}
                                    </h3>

                                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                                        Jelajahi
                                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="mt-10 rounded-3xl border border-dashed border-taupe/50 bg-cream p-12 text-center">
                        <Building2 className="mx-auto h-10 w-10 text-taupe" />

                        <p className="mt-4 font-medium text-cocoa">
                            Kategori venue belum tersedia.
                        </p>

                        <p className="mt-2 text-sm text-mocha">
                            Admin dapat menambahkan kategori melalui dashboard.
                        </p>
                    </div>
                )}
            </section>

            {/* FEATURED VENUES */}
            <section className="bg-beige/50">
                <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-dark">
                                Pilihan Terbaik
                            </p>

                            <h2 className="mt-3 font-display text-3xl font-semibold text-cocoa sm:text-4xl">
                                Venue Unggulan
                            </h2>

                            <p className="mt-3 text-sm text-mocha">
                                Pilihan tempat untuk berbagai acara spesial Anda.
                            </p>
                        </div>

                        <Link
                            href="/venues"
                            className="inline-flex items-center gap-2 font-semibold text-champagne-dark transition hover:text-cocoa"
                        >
                            Buka Katalog Lengkap
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {featuredVenues.length > 0 ? (
                        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredVenues.map((venue) => (
                                <VenueCard
                                    key={venue.id}
                                    venue={venue}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 overflow-hidden rounded-3xl border border-dashed border-taupe/50 bg-cream p-12 text-center">
                            <Building2 className="mx-auto h-12 w-12 text-champagne-dark" />

                            <h3 className="mt-5 font-display text-xl font-semibold text-cocoa">
                                Venue pilihan segera hadir
                            </h3>

                            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-mocha">
                                Belum ada venue aktif yang diterbitkan.
                                Venue yang ditambahkan dan diaktifkan oleh
                                admin akan muncul secara otomatis di bagian ini.
                            </p>

                            <Link
                                href="/venues"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-champagne-dark"
                            >
                                Jelajahi Katalog
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* ADVANTAGES */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-champagne-dark">
                        Mengapa Memilih Kami
                    </p>

                    <h2 className="mt-3 font-display text-3xl font-semibold text-cocoa sm:text-4xl">
                        Booking Lebih Mudah dan Terpercaya
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-mocha">
                        Proses pemesanan yang jelas untuk membantu Anda
                        merencanakan acara dengan lebih nyaman.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {features.map((feature) => (
                        <article
                            key={feature.title}
                            className="rounded-3xl bg-cream p-8 ring-1 ring-cocoa/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-beige text-champagne-dark">
                                <feature.icon
                                    className="h-7 w-7"
                                    strokeWidth={1.5}
                                />
                            </span>

                            <h3 className="mt-6 font-display text-xl font-semibold text-cocoa">
                                {feature.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-mocha">
                                {feature.description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
                <div className="overflow-hidden rounded-[2rem] bg-cocoa text-ivory">
                    <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.4fr_0.8fr] lg:p-16">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-champagne">
                                Cara Kerja
                            </p>

                            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold sm:text-4xl">
                                Dari memilih venue sampai acara Anda berlangsung
                            </h2>

                            <div className="mt-10 grid gap-8 sm:grid-cols-2">
                                {steps.map((step, index) => (
                                    <div
                                        key={step.title}
                                        className="flex gap-4"
                                    >
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-champagne">
                                            <step.icon className="h-5 w-5" />
                                        </span>

                                        <div>
                                            <h3 className="font-semibold">
                                                {index + 1}. {step.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-7 text-ivory/65">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col justify-center rounded-3xl border border-ivory/10 bg-ivory/5 p-8">
                            <Sparkles className="h-9 w-9 text-champagne" />

                            <h3 className="mt-5 font-display text-2xl font-semibold">
                                Siap merencanakan acara?
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-ivory/70">
                                Temukan tempat yang tepat untuk seminar,
                                konferensi, gathering, ulang tahun, dan
                                berbagai acara spesial.
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-sm text-ivory/70">
                                <MapPin className="h-4 w-4 text-champagne" />
                                Temukan venue pilihan Anda.
                            </div>

                            <div className="mt-3 flex items-center gap-2 text-sm text-ivory/70">
                                <Users className="h-4 w-4 text-champagne" />
                                Booking dengan akun customer.
                            </div>

                            <Link
                                href="/venues"
                                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-sm font-semibold text-espresso transition hover:bg-ivory"
                            >
                                Mulai Jelajahi
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
