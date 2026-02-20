import { Navbar } from './components/Navbar';
import { Features } from './sections/Features';
import { Footer } from './sections/Footer';
import { Games } from './sections/Games';
import { Hero } from './sections/Hero';
import { Promo } from './sections/Promo';

function App() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark font-body flex min-h-screen flex-col text-slate-800 transition-colors duration-300 dark:text-slate-200">
            <Navbar />
            <Hero />
            <main className="container mx-auto flex-grow space-y-16 px-4 py-12 lg:px-8">
                <Games />
                <Promo />
                <Features />
            </main>
            <Footer />
        </div>
    );
}

export default App;
