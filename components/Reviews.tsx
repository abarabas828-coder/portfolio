import { MessageCircle } from 'lucide-react';

export default function Reviews() {
    return (
        <section id="reviews" className="py-20 md:py-28 bg-zinc-950 relative">
            <div className="max-w-4xl mx-auto px-5 md:px-6 text-center">

                <div className="mb-8">
                    <MessageCircle className="w-14 h-14 md:w-16 md:h-16 mx-auto text-blue-500 mb-6" />
                </div>

                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
                    Отзывы
                </h2>

                <p className="text-lg md:text-2xl text-zinc-400 mb-10 md:mb-12 max-w-2xl mx-auto">
                    Реальные отзывы от клиентов и учеников.
                </p>

                {/* Главная карточка отзыва */}
                <div className="max-w-xl mx-auto bg-zinc-900 border border-white/10 rounded-3xl p-8 md:p-12 hover:border-blue-500/30 transition-all duration-300">

                    <div className="text-5xl md:text-6xl mb-8">⭐⭐⭐⭐⭐</div>

                    <p className="text-lg md:text-xl text-zinc-300 italic mb-10 leading-relaxed">
                        «Евгений — один из лучших разработчиков и менторов, с которыми я работал.
                        Очень рекомендую!»
                    </p>

                    <div className="flex items-center justify-center gap-4 mb-10 md:mb-12">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                            👨‍💼
                        </div>
                        <div className="text-left">
                            <div className="font-semibold text-base md:text-lg">Александр Петров</div>
                            <div className="text-sm text-zinc-500">CEO • Основатель стартапа</div>
                        </div>
                    </div>

                    <a
                        href="https://t.me/+sx7UI9JRW7g1MDMy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-white text-black font-semibold text-base md:text-lg px-8 md:px-10 py-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 w-full md:w-auto justify-center"
                    >
                        Посмотреть все отзывы в Telegram
                        <span className="text-xl">→</span>
                    </a>

                    <p className="text-sm text-zinc-500 mt-6">
                        Присоединяйся — там уже больше 15 отзывов
                    </p>
                </div>
            </div>
        </section>
    );
}