import { ArrowRight, Ticket } from 'lucide-react';
import { useState } from 'react';

interface Game {
    id: number;
    name: string;
    publisher: string;
    price: string;
    image: string;
    isHot?: boolean;
    isNew?: boolean;
}

const games: Game[] = [
    {
        id: 1,
        name: 'Mobile Legends',
        publisher: 'Moonton',
        price: 'Rp 1.500',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
        isHot: true,
    },
    {
        id: 2,
        name: 'Free Fire',
        publisher: 'Garena',
        price: 'Rp 1.000',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 3,
        name: 'PUBG Mobile',
        publisher: 'Tencent',
        price: 'Rp 5.000',
        image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 4,
        name: 'Genshin Impact',
        publisher: 'HoYoverse',
        price: 'Rp 16.000',
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 5,
        name: 'Valorant',
        publisher: 'Riot Games',
        price: 'Rp 12.000',
        image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 6,
        name: 'Roblox',
        publisher: 'Roblox Corp',
        price: 'Rp 10.000',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 7,
        name: 'CODM',
        publisher: 'Activision',
        price: 'Rp 5.000',
        image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 8,
        name: 'Steam Wallet',
        publisher: 'Voucher',
        price: 'Rp 12.000',
        image: '',
    },
];

const categories = [
    'Semua',
    'Mobile Legends',
    'Free Fire',
    'PUBG Mobile',
    'Genshin Impact',
    'Valorant',
];

export function Games() {
    const [activeCategory, setActiveCategory] = useState('Semua');

    const filteredGames =
        activeCategory === 'Semua'
            ? games
            : games.filter((game) => game.name.includes(activeCategory));

    return (
        <section id="games" className="space-y-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <h2 className="font-display flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
                    <span className="h-8 w-1.5 rounded-full bg-primary" />
                    Game Populer
                </h2>
                <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-4 md:pb-0">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`flex-shrink-0 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                                activeCategory === category
                                    ? 'bg-primary text-slate-900 shadow-lg shadow-primary/20'
                                    : 'dark:bg-surface-dark border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary dark:hover:text-primary'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {filteredGames.map((game) => (
                    <div
                        key={game.id}
                        className="group dark:bg-surface-dark gold-glow relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-primary dark:border-slate-700 dark:hover:border-primary"
                    >
                        {game.isHot && (
                            <div className="absolute top-3 right-3 z-10">
                                <span className="rounded-lg bg-red-600 px-2 py-1 text-xs font-bold text-white shadow-md">
                                    HOT
                                </span>
                            </div>
                        )}
                        <div className="aspect-[4/3] overflow-hidden">
                            {game.image ? (
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-slate-900">
                                    <Ticket className="h-16 w-16 text-slate-500 transition-colors group-hover:text-primary" />
                                </div>
                            )}
                        </div>
                        <div className="space-y-3 p-4">
                            <div>
                                <h3 className="truncate font-bold text-slate-900 dark:text-white">
                                    {game.name}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {game.publisher}
                                </p>
                            </div>
                            <div className="flex items-end justify-between">
                                <div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                        Mulai dari
                                    </p>
                                    <p className="font-bold text-primary">
                                        {game.price}
                                    </p>
                                </div>
                                <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 transition-colors group-hover:bg-primary group-hover:text-slate-900 dark:bg-slate-800">
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <button className="rounded-xl border border-slate-300 px-8 py-3 font-medium text-slate-600 transition-all hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary dark:hover:text-primary">
                    Tampilkan Lebih Banyak
                </button>
            </div>
        </section>
    );
}
