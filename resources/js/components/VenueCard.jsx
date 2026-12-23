import { Link } from '@inertiajs/react';
import { Building2, MapPin, Users } from 'lucide-react';
import { formatRupiah } from '../utils/format';

export default function VenueCard({ venue }) {
    return (
        <Link
            href={`/venues/${venue.slug}`}
            className="group flex flex-col overflow-hidden rounded-3xl bg-cream shadow-[0_10px_40px_rgba(62,44,34,0.08)] ring-1 ring-cocoa/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(62,44,34,0.16)]"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-beige via-latte to-champagne/40">
                {venue.primary_image_url ? (
                    <img
                        src={venue.primary_image_url}
                        alt={venue.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-mocha">
                        <Building2 className="h-12 w-12" strokeWidth={1.25} />
                        <span className="font-display text-lg font-semibold">
                            {venue.name}
                        </span>
                    </div>
                )}
                {venue.category && (
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-champagne-dark backdrop-blur">
                        {venue.category.name}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold leading-snug text-cocoa line-clamp-2">
                    {venue.name}
                </h3>

                <div className="mt-3 space-y-1.5 text-sm text-mocha">
                    <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-champagne" />
                        {venue.location}
                    </p>
                    <p className="flex items-center gap-2">
                        <Users className="h-4 w-4 shrink-0 text-champagne" />
                        Kapasitas hingga {venue.capacity} tamu
                    </p>
                </div>

                {venue.facilities?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {venue.facilities.map((facility) => (
                            <span
                                key={facility.id}
                                className="rounded-full bg-beige px-2.5 py-1 text-xs font-medium text-mocha"
                            >
                                {facility.name}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-auto flex items-end justify-between pt-5">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-taupe">
                            Mulai dari
                        </p>
                        <p className="text-lg font-bold text-cocoa">
                            {formatRupiah(venue.price)}
                            <span className="text-xs font-medium text-mocha"> / booking</span>
                        </p>
                    </div>
                    <span className="rounded-full bg-cocoa px-4 py-2 text-sm font-semibold text-ivory transition group-hover:bg-champagne-dark">
                        Detail
                    </span>
                </div>
            </div>
        </Link>
    );
}
