import { CreditCard, Headphones, Shield, Zap } from 'lucide-react';

const features = [
    {
        icon: Zap,
        title: 'Proses Kilat',
        description: 'Otomatis 1-3 Detik',
        color: 'blue',
    },
    {
        icon: Shield,
        title: 'Aman & Legal',
        description: '100% Legal & Resmi',
        color: 'green',
    },
    {
        icon: Headphones,
        title: 'Layanan 24/7',
        description: 'CS Siap Membantu',
        color: 'purple',
    },
    {
        icon: CreditCard,
        title: 'Metode Lengkap',
        description: 'QRIS, E-Wallet, Pulsa',
        color: 'yellow',
    },
];

const colorClasses: Record<
    string,
    { bg: string; text: string; darkBg: string; darkText: string }
> = {
    blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        darkBg: 'dark:bg-blue-900/30',
        darkText: 'dark:text-blue-400',
    },
    green: {
        bg: 'bg-green-100',
        text: 'text-green-600',
        darkBg: 'dark:bg-green-900/30',
        darkText: 'dark:text-green-400',
    },
    purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        darkBg: 'dark:bg-purple-900/30',
        darkText: 'dark:text-purple-400',
    },
    yellow: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-600',
        darkBg: 'dark:bg-yellow-900/30',
        darkText: 'dark:text-yellow-400',
    },
};

export function Features() {
    return (
        <section className="grid grid-cols-2 gap-8 border-t border-b border-slate-200 py-8 md:grid-cols-4 dark:border-slate-800">
            {features.map((feature) => {
                const colors = colorClasses[feature.color];
                const Icon = feature.icon;
                return (
                    <div
                        key={feature.title}
                        className="flex flex-col items-center space-y-2 text-center"
                    >
                        <div
                            className={`flex h-12 w-12 items-center justify-center rounded-full ${colors.bg} ${colors.text} ${colors.darkBg} ${colors.darkText}`}
                        >
                            <Icon className="h-6 w-6" />
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white">
                            {feature.title}
                        </h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {feature.description}
                        </p>
                    </div>
                );
            })}
        </section>
    );
}
