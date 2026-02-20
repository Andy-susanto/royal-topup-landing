import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Navbar() {
    const [isDark, setIsDark] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <nav className="bg-surface-light/90 dark:bg-surface-dark/90 sticky top-0 z-50 border-b border-slate-200 shadow-sm backdrop-blur-md dark:border-slate-800">
            <div className="container mx-auto flex items-center justify-between gap-8 px-4 py-4 lg:px-8">
                <a href="#" className="flex flex-shrink-0 items-center gap-3">
                    <img
                        src="/royal-logo.jpg"
                        alt="Royal Shop Logo"
                        className="h-10 w-10 rounded-full border-2 border-primary object-cover shadow-lg"
                    />
                    <span className="font-display text-xl font-bold tracking-wide text-slate-900 lg:text-2xl dark:text-white">
                        ROYAL <span className="text-primary">SHOP</span>
                    </span>
                </a>

                <div className="relative hidden max-w-xl flex-grow md:block">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Cari game / voucher..."
                        className="block w-full rounded-xl border border-slate-300 bg-slate-100 py-2.5 pr-3 pl-10 leading-5 placeholder-slate-500 transition-colors focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:focus:bg-slate-800"
                    />
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden items-center gap-6 text-sm font-medium lg:flex">
                        <a
                            href="#games"
                            className="transition-colors hover:text-primary"
                        >
                            Kategori
                        </a>
                        <a
                            href="#promo"
                            className="transition-colors hover:text-primary"
                        >
                            Promo
                        </a>
                        <a
                            href="#footer"
                            className="transition-colors hover:text-primary"
                        >
                            Cek Pesanan
                        </a>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            {isDark ? (
                                <Sun className="h-5 w-5" />
                            ) : (
                                <Moon className="h-5 w-5" />
                            )}
                        </button>

                        <a
                            href="#"
                            className="hover:bg-primary-hover hidden items-center justify-center rounded-xl border border-transparent bg-primary px-5 py-2 text-sm font-medium text-slate-900 shadow-lg shadow-primary/20 transition-all sm:inline-flex"
                        >
                            Masuk
                        </a>

                        <button
                            onClick={() =>
                                setIsMobileMenuOpen(!isMobileMenuOpen)
                            }
                            className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-200 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="dark:bg-surface-dark border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800">
                    <div className="flex flex-col gap-4">
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Cari game / voucher..."
                                className="block w-full rounded-xl border border-slate-300 bg-slate-100 py-2.5 pr-3 pl-10 leading-5 placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <a
                                href="#games"
                                className="rounded-lg px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                Kategori
                            </a>
                            <a
                                href="#promo"
                                className="rounded-lg px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                Promo
                            </a>
                            <a
                                href="#footer"
                                className="rounded-lg px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                Cek Pesanan
                            </a>
                        </div>
                        <a
                            href="#"
                            className="hover:bg-primary-hover inline-flex items-center justify-center rounded-xl border border-transparent bg-primary px-5 py-2 text-sm font-medium text-slate-900 shadow-lg shadow-primary/20 transition-all"
                        >
                            Masuk
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
