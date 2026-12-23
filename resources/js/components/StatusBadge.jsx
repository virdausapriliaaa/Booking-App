const BOOKING_STYLES = {
    pending: 'bg-amber-100 text-amber-800 ring-amber-200',
    confirmed: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
    rejected: 'bg-rose-100 text-rose-800 ring-rose-200',
    cancelled: 'bg-stone-200 text-stone-700 ring-stone-300',
    completed: 'bg-sky-100 text-sky-800 ring-sky-200',
};

const PAYMENT_STYLES = {
    unpaid: 'bg-amber-100 text-amber-800 ring-amber-200',
    paid: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
    cancelled: 'bg-stone-200 text-stone-700 ring-stone-300',
    refunded: 'bg-violet-100 text-violet-800 ring-violet-200',
};

const LABELS = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
    completed: 'Completed',
    unpaid: 'Unpaid',
    paid: 'Paid',
    refunded: 'Refunded',
};

export default function StatusBadge({ status, type = 'booking' }) {
    if (!status) {
        return <span className="text-stone-400">-</span>;
    }

    const styles = type === 'payment' ? PAYMENT_STYLES : BOOKING_STYLES;

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styles[status] ?? 'bg-stone-100 text-stone-700 ring-stone-200'}`}
        >
            {LABELS[status] ?? status}
        </span>
    );
}
