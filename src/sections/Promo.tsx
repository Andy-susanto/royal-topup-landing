import { Zap } from 'lucide-react';

export function Promo() {
    return (
        <section
            id="promo"
            className="relative overflow-hidden rounded-2xl shadow-2xl"
        >
            <div className="from-surface-dark absolute inset-0 bg-gradient-to-r to-slate-900" />
            <div className="absolute top-0 right-0 h-full w-64 translate-x-16 -skew-x-12 transform bg-primary/10" />
            <div className="relative z-10 flex flex-col items-center justify-between gap-8 p-8 md:flex-row md:p-12">
                <div className="max-w-2xl space-y-4">
                    <div className="inline-block rounded bg-red-600 px-3 py-1 text-xs font-bold text-white uppercase">
                        Limited Offer
                    </div>
                    <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                        Promo Royal Topup{' '}
                        <span className="text-primary">Minggu Ini</span>
                    </h2>
                    <p className="text-lg text-slate-300">
                        Dapatkan cashback hingga 50% untuk topup pertama di
                        Mobile Legends dan Free Fire. Syarat & ketentuan
                        berlaku.
                    </p>
                </div>
                <div className="flex-shrink-0">
                    <button className="hover:bg-primary-hover inline-flex transform items-center justify-center rounded-xl bg-primary px-8 py-4 font-bold text-slate-900 shadow-lg shadow-primary/30 transition-all hover:scale-105">
                        <Zap className="mr-2 h-5 w-5" />
                        Lihat Semua Promo
                    </button>
                </div>
            </div>
        </section>
    );
}
