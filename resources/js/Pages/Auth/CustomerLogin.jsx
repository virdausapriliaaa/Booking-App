import { Head, Link, useForm } from '@inertiajs/react';
import { LoaderCircle, LockKeyhole, LogIn, Mail } from 'lucide-react';
import AuthLayout from '../../Layouts/AuthLayout';

export default function CustomerLogin() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/login', {
            onFinish: () => form.reset('password'),
        });
    };

    const inputClass =
        'w-full rounded-2xl border border-beige bg-white px-4 py-3 pl-11 text-cocoa outline-none transition focus:border-champagne focus:ring-2 focus:ring-champagne/25 placeholder:text-taupe';

    return (
        <AuthLayout>
            <Head title="Login Customer" />

            <p className="text-xs font-bold uppercase tracking-[0.24em] text-champagne-dark">
                Selamat Datang Kembali
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold">Login Customer</h1>
            <p className="mt-2 text-sm leading-relaxed text-mocha">
                Masuk untuk mengajukan booking venue dan memantau status
                pengajuan serta pembayaran Anda.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
                <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                        Email
                    </label>
                    <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                        <input
                            id="email"
                            type="email"
                            autoComplete="username"
                            value={form.data.email}
                            onChange={(event) => form.setData('email', event.target.value)}
                            placeholder="nama@email.com"
                            className={inputClass}
                        />
                    </div>
                    {form.errors.email && (
                        <p className="mt-1.5 text-sm font-medium text-rose-700">{form.errors.email}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block text-sm font-semibold">
                        Password
                    </label>
                    <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            placeholder="Password Anda"
                            className={inputClass}
                        />
                    </div>
                    {form.errors.password && (
                        <p className="mt-1.5 text-sm font-medium text-rose-700">{form.errors.password}</p>
                    )}
                </div>

                <label className="flex cursor-pointer items-center gap-3 text-sm text-mocha">
                    <input
                        type="checkbox"
                        checked={form.data.remember}
                        onChange={(event) => form.setData('remember', event.target.checked)}
                        className="h-4 w-4 rounded border-beige accent-[#3e2c22]"
                    />
                    Ingat saya di perangkat ini
                </label>

                <button
                    type="submit"
                    disabled={form.processing}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3.5 font-semibold text-ivory transition hover:bg-champagne-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {form.processing ? (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                    ) : (
                        <LogIn className="h-5 w-5" />
                    )}
                    {form.processing ? 'Memproses...' : 'Masuk'}
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-mocha">
                Belum punya akun?{' '}
                <Link href="/register" className="font-semibold text-champagne-dark underline-offset-4 hover:underline">
                    Daftar sebagai customer
                </Link>
            </p>
        </AuthLayout>
    );
}
