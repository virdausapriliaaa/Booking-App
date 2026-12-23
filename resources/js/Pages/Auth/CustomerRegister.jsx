import { Head, Link, useForm } from '@inertiajs/react';
import { LoaderCircle, LockKeyhole, Mail, Phone, UserRound, UserPlus } from 'lucide-react';
import AuthLayout from '../../Layouts/AuthLayout';

export default function CustomerRegister() {
    const form = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/register', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    };

    const inputClass =
        'w-full rounded-2xl border border-beige bg-white px-4 py-3 pl-11 text-cocoa outline-none transition focus:border-champagne focus:ring-2 focus:ring-champagne/25 placeholder:text-taupe';

    const fields = [
        {
            id: 'name',
            label: 'Nama Lengkap',
            type: 'text',
            icon: UserRound,
            autoComplete: 'name',
            placeholder: 'Nama lengkap Anda',
            value: form.data.name,
            onChange: (event) => form.setData('name', event.target.value),
        },
        {
            id: 'email',
            label: 'Email',
            type: 'email',
            icon: Mail,
            autoComplete: 'username',
            placeholder: 'nama@email.com',
            value: form.data.email,
            onChange: (event) => form.setData('email', event.target.value),
        },
        {
            id: 'phone',
            label: 'Nomor Telepon (opsional)',
            type: 'tel',
            icon: Phone,
            autoComplete: 'tel',
            placeholder: '08xxxxxxxxxx',
            value: form.data.phone,
            onChange: (event) => form.setData('phone', event.target.value),
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            icon: LockKeyhole,
            autoComplete: 'new-password',
            placeholder: 'Buat password yang kuat',
            value: form.data.password,
            onChange: (event) => form.setData('password', event.target.value),
        },
        {
            id: 'password_confirmation',
            label: 'Konfirmasi Password',
            type: 'password',
            icon: LockKeyhole,
            autoComplete: 'new-password',
            placeholder: 'Ulangi password Anda',
            value: form.data.password_confirmation,
            onChange: (event) => form.setData('password_confirmation', event.target.value),
        },
    ];

    return (
        <AuthLayout>
            <Head title="Registrasi Customer" />

            <p className="text-xs font-bold uppercase tracking-[0.24em] text-champagne-dark">
                Buat Akun Baru
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold">Registrasi Customer</h1>
            <p className="mt-2 text-sm leading-relaxed text-mocha">
                Daftar untuk dapat mengajukan booking venue. Pendaftaran publik
                hanya membuat akun customer.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
                {fields.map((field) => (
                    <div key={field.id}>
                        <label htmlFor={field.id} className="mb-2 block text-sm font-semibold">
                            {field.label}
                        </label>
                        <div className="relative">
                            <field.icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" />
                            <input
                                id={field.id}
                                type={field.type}
                                autoComplete={field.autoComplete}
                                value={field.value}
                                onChange={field.onChange}
                                placeholder={field.placeholder}
                                className={inputClass}
                            />
                        </div>
                        {form.errors[field.id] && (
                            <p className="mt-1.5 text-sm font-medium text-rose-700">{form.errors[field.id]}</p>
                        )}
                    </div>
                ))}

                <button
                    type="submit"
                    disabled={form.processing}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3.5 font-semibold text-ivory transition hover:bg-champagne-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {form.processing ? (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                    ) : (
                        <UserPlus className="h-5 w-5" />
                    )}
                    {form.processing ? 'Memproses...' : 'Daftar'}
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-mocha">
                Sudah punya akun?{' '}
                <Link href="/login" className="font-semibold text-champagne-dark underline-offset-4 hover:underline">
                    Login di sini
                </Link>
            </p>
        </AuthLayout>
    );
}
