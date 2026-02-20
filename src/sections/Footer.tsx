import { Camera, PlayCircle } from 'lucide-react';

const siteLinks = [
    { label: 'Beranda', href: '#' },
    { label: 'Semua Game', href: '#games' },
    { label: 'Daftar Harga', href: '#' },
    { label: 'Cek Pesanan', href: '#' },
    { label: 'Ulasan', href: '#' },
];

const supportLinks = [
    { label: 'Hubungi Kami', href: '#' },
    { label: 'Syarat & Ketentuan', href: '#' },
    { label: 'Kebijakan Privasi', href: '#' },
    { label: 'FAQ', href: '#' },
];

const paymentMethods = ['QRIS', 'DANA', 'OVO', 'BCA', 'BRI', 'MANDIRI'];

export function Footer() {
    return (
        <footer
            id="footer"
            className="dark:bg-surface-dark border-t border-slate-200 bg-white pt-16 pb-8 dark:border-slate-800"
        >
            <div className="container mx-auto px-4 lg:px-8">
                <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <a href="#" className="flex items-center gap-3">
                            <img
                                src="/royal-logo.jpg"
                                alt="Royal Shop Logo"
                                className="h-8 w-8 rounded-full border-2 border-primary object-cover shadow-lg"
                            />
                            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                ROYAL <span className="text-primary">SHOP</span>
                            </span>
                        </a>
                        <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                            Royal Shop adalah platform topup game termurah dan
                            terpercaya di Indonesia. Kami menyediakan layanan
                            topup game mobile dan PC dengan proses instan.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400"
                            >
                                <Camera className="h-4 w-4" />
                            </a>
                            <a
                                href="#"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400"
                            >
                                <PlayCircle className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display mb-6 font-bold text-slate-900 dark:text-white">
                            Peta Situs
                        </h4>
                        <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                            {siteLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display mb-6 font-bold text-slate-900 dark:text-white">
                            Dukungan
                        </h4>
                        <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                            {supportLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display mb-6 font-bold text-slate-900 dark:text-white">
                            Pembayaran
                        </h4>
                        <div className="grid grid-cols-3 gap-3">
                            {paymentMethods.map((method) => (
                                <div
                                    key={method}
                                    className="flex h-10 items-center justify-center rounded bg-slate-100 p-2 dark:bg-slate-800"
                                >
                                    <span className="text-[10px] font-bold text-slate-500">
                                        {method}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row dark:border-slate-700/50">
                    <p className="text-center text-xs text-slate-500 md:text-left dark:text-slate-400">
                        © 2024 Royal Topup Indonesia. All rights reserved.
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        ON TRANSAKSI 24 JAM
                    </p>
                </div>
            </div>
        </footer>
    );
}
