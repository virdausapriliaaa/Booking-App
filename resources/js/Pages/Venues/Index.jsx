import { Head, Link, router, useForm } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, SearchX } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';
import VenueCard from '../../components/VenueCard';

export default function Index({ venues, filters, categories = [], locations = [] }) {
    const form = useForm({
        search: filters.search ?? '',
        category: filters.category ?? '',
        location: filters.location ?? '',
        min_capacity: filters.min_capacity ?? '',
        min_price: filters.min_price ?? '',
        max_price: filters.max_price ?? '',
        sort: filters.sort ?? 'latest',
    });

    const hasActiveFilters =
        form.data.search ||
        form.data.category ||
        form.data.location ||
        form.data.min_capacity ||
        form.data.min_price ||
        form.data.max_price ||
        form.data.sort !== 'latest';

    const submit = (event) => {
        event.preventDefault();
        router.get('/venues', form.data, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const resetFilters = () => {
        router.get('/venues', {}, { preserveScroll: true });
    };

    const inputClass =
        'w-full rounded-2xl border border-beige bg-white px-4 py-3 text-cocoa outline-none transition focus:border-champagne focus:ring-2 focus:ring-champagne/25 placeholder:text-taupe';

    return (
        <PublicLayout>
            <Head title="Katalog Venue" />

            <section className="bg-espresso text-ivory">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-champagne">
                        Katalog Venue
                    </p>
                    <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
                        Temukan venue untuk acara Anda
                    </h1>
                    <p className="mt-4 max-w-2xl text-ivory/70">
                        Saring berdasarkan kategori, lokasi, kapasitas, dan
                        rentang harga. Hanya venue berstatus aktif yang tampil.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                <form
                    onSubmit={submit}
                    className="rounded-3xl bg-cream p-5 shadow-[0_10px_40px_rgba(62,44,34,0.07)] ring-1 ring-cocoa/5 sm:p-7"
                >
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <label className="lg:col-span-2">
                            <span className="mb-2 block text-sm font-semibold">Pencarian</span>
                            <input
                                type="text"
                                value={form.data.search}
                                onChange={(event) => form.setData('search', event.target.value)}
                                placeholder="Nama venue, lokasi, atau alamat..."
                                className={inputClass}
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Kategori</span>
                            <select
                                value={form.data.category}
                                onChange={(event) => form.setData('category', event.target.value)}
                                className={inputClass}
                            >
                                <option value="">Semua Kategori</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.slug}>
                                        {category.name} ({category.venues_count})
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Lokasi</span>
                            <select
                                value={form.data.location}
                                onChange={(event) => form.setData('location', event.target.value)}
                                className={inputClass}
                            >
                                <option value="">Semua Lokasi</option>
                                {locations.map((location) => (
                                    <option key={location} value={location}>
                                        {location}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Kapasitas Minimum</span>
                            <input
                                type="number"
                                min="1"
                                value={form.data.min_capacity}
                                onChange={(event) => form.setData('min_capacity', event.target.value)}
                                placeholder="cth. 100"
                                className={inputClass}
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Harga Minimum</span>
                            <input
                                type="number"
                                min="0"
                                value={form.data.min_price}
                                onChange={(event) => form.setData('min_price', event.target.value)}
                                placeholder="Rp minimum"
                                className={inputClass}
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Harga Maksimum</span>
                            <input
                                type="number"
                                min="0"
                                value={form.data.max_price}
                                onChange={(event) => form.setData('max_price', event.target.value)}
                                placeholder="Rp maksimum"
                                className={inputClass}
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-sm font-semibold">Urutkan</span>
                            <select
                                value={form.data.sort}
                                onChange={(event) => form.setData('sort', event.target.value)}
                                className={inputClass}
                            >
                                <option value="latest">Paling Baru</option>
                                <option value="price_asc">Harga Terendah</option>
                                <option value="price_desc">Harga Tertinggi</option>
                                <option value="name_asc">Nama A–Z</option>
                                <option value="name_desc">Nama Z–A</option>
                            </select>
                        </label>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 font-semibold text-ivory transition hover:bg-champagne-dark"
                        >
                            <Search className="h-4 w-4" />
                            Terapkan Filter
                        </button>
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 rounded-full bg-beige px-6 py-3 font-semibold text-cocoa transition hover:bg-latte"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Atur Ulang
                            </button>
                        )}
                        <p className="text-sm text-mocha">
                            Menampilkan <strong className="text-cocoa">{venues.total}</strong> venue
                        </p>
                    </div>
                </form>

                {venues.data.length > 0 ? (
                    <>
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {venues.data.map((venue) => (
                                <VenueCard key={venue.id} venue={venue} />
                            ))}
                        </div>

                        {venues.last_page > 1 && (
                            <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination katalog venue">
                                {venues.links.map((link, index) => {
                                    if (!link.url) {
                                        return (
                                            <span
                                                key={index}
                                                className="flex h-11 w-11 items-center justify-center rounded-full bg-beige text-taupe"
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    }

                                    const isPrevious = index === 0;
                                    const isNext = index === venues.links.length - 1;

                                    return (
                                        <Link
                                            key={index}
                                            href={link.url}
                                            preserveScroll
                                            className={`flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold transition ${
                                                link.active
                                                    ? 'bg-cocoa text-ivory'
                                                    : 'bg-cream text-cocoa ring-1 ring-cocoa/10 hover:bg-beige'
                                            }`}
                                        >
                                            {isPrevious ? (
                                                <ChevronLeft className="h-5 w-5" />
                                            ) : isNext ? (
                                                <ChevronRight className="h-5 w-5" />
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
                    <div className="mt-10 rounded-3xl border border-dashed border-taupe/50 bg-cream/70 px-6 py-16 text-center">
                        <SearchX className="mx-auto h-12 w-12 text-taupe" strokeWidth={1.25} />
                        <h2 className="mt-4 font-display text-2xl font-semibold">
                            Tidak ada venue yang cocok
                        </h2>
                        <p className="mx-auto mt-2 max-w-md text-mocha">
                            {hasActiveFilters
                                ? 'Coba longgarkan filter pencarian Anda, atau atur ulang untuk melihat seluruh katalog.'
                                : 'Belum ada venue berstatus aktif yang diterbitkan admin. Venue baru akan otomatis tampil di katalog.'}
                        </p>
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 font-semibold text-ivory transition hover:bg-champagne-dark"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Atur Ulang Filter
                            </button>
                        )}
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
