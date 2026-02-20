import { HelpCircle, TrendingUp, Verified, Zap } from 'lucide-react';

export function Hero() {
    return (
        <header className="bg-surface-dark relative overflow-hidden py-16 lg:py-24">
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(11,17,32,0.8)] to-[rgba(11,17,32,1)]" />
                <img
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                    alt="Gaming Background"
                    className="h-full w-full object-cover"
                />
            </div>
            <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-primary/10 to-transparent" />

            <div className="relative z-10 container mx-auto flex flex-col items-center justify-between gap-12 px-4 md:flex-row lg:px-8">
                <div className="w-full space-y-6 text-center md:w-1/2 md:text-left">
                    <div className="mb-2 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary" />
                        Official Partner
                    </div>

                    <h1 className="font-display text-4xl leading-tight font-extrabold text-white lg:text-6xl">
                        Topup Game <br />
                        <span className="text-gradient-gold">
                            Cepat, Aman & Resmi
                        </span>
                    </h1>

                    <p className="mx-auto max-w-lg text-lg font-light text-slate-300 md:mx-0 lg:text-xl">
                        Nikmati layanan topup premium dengan proses instan 24/7.
                        Harga termurah dan terpercaya untuk semua game
                        favoritmu.
                    </p>

                    <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row md:justify-start">
                        <button className="hover:bg-primary-hover inline-flex transform items-center justify-center rounded-xl border border-transparent bg-primary px-8 py-4 text-base font-bold text-slate-900 shadow-lg shadow-primary/30 transition-all hover:-translate-y-1 hover:shadow-primary/50">
                            <Zap className="mr-2 h-5 w-5" />
                            Mulai Topup
                        </button>
                        <button className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10">
                            <HelpCircle className="mr-2 h-5 w-5" />
                            Cara Order
                        </button>
                    </div>
                </div>

                <div className="relative w-full md:w-5/12">
                    <div className="relative mx-auto aspect-square w-full max-w-md">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
                        <div className="relative z-10 flex h-full w-full items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1560253023-3ec5d502959f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                alt="Gaming Illustration"
                                className="h-full w-full rotate-3 rounded-3xl border-2 border-slate-700/50 object-cover shadow-2xl transition-transform duration-500 hover:rotate-0"
                            />
                            <div className="bg-surface-dark absolute -bottom-6 -left-6 flex items-center gap-3 rounded-xl border border-primary/30 p-4 shadow-xl">
                                <div className="rounded-lg bg-green-500/10 p-2">
                                    <Verified className="h-6 w-6 text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase">
                                        Transaksi Sukses
                                    </p>
                                    <p className="text-lg font-bold text-white">
                                        1.5M+
                                    </p>
                                </div>
                            </div>
                            <div className="absolute -top-4 -right-4 rounded-full bg-primary/20 px-3 py-1 backdrop-blur-sm">
                                <TrendingUp className="h-5 w-5 text-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
