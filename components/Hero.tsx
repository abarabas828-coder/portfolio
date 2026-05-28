export default function Hero() {
    return (
        <section className="hero-bg min-h-screen flex items-center pt-16 md:pt-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">

                {/* Левая часть - текст */}
                <div className="space-y-8 md:space-y-10 text-center md:text-left">
                    <p className="text-blue-400 tracking-[3px] text-sm font-medium">
                        ПРИВЕТ, Я
                    </p>

                    <h1 className="text-5xl md:text-6xl lg:text-[92px] font-bold leading-[1.05] tracking-tighter text-glow">
                        БАРАБАШ<br />ЕВГЕНИЙ
                    </h1>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-zinc-400">
                        Fullstack-разработчик,<br className="hidden md:block" />
                        Репетитор<br className="hidden md:block" />
                        <span className="text-white">и UI-энтузиаст</span>
                    </h2>

                    <p className="text-lg md:text-xl text-zinc-400 max-w-lg mx-auto md:mx-0">
                        Создаю современные, быстрые и эмоционально заряженные интерфейсы.
                        Более 20 коммерческих проектов и опыт наставничества.
                    </p>

                    {/* Кнопки */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
                        <a
                            href="#projects"
                            className="btn-primary flex items-center justify-center gap-3 py-4 px-8 text-lg"
                        >
                            Смотреть работы
                            <span>→</span>
                        </a>
                        <a
                            href="#contact"
                            className="btn-secondary py-4 px-8 text-lg"
                        >
                            Связаться со мной
                        </a>
                    </div>

                    {/* Статистика */}
                    <div className="flex justify-center md:justify-start gap-8 md:gap-10 pt-6 md:pt-8">
                        <div>
                            <div className="text-3xl md:text-4xl font-bold">20+</div>
                            <div className="text-sm md:text-base text-zinc-500">Проектов</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold">3</div>
                            <div className="text-sm md:text-base text-zinc-500">года опыта</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold">30+</div>
                            <div className="text-sm md:text-base text-zinc-500">учеников</div>
                        </div>
                    </div>
                </div>

                {/* Правая часть — Фото */}
                <div className="flex justify-center md:justify-end pt-8 md:pt-0">
                    <div className="relative w-[280px] md:w-[380px] lg:w-[420px]">
                        <div className="w-full aspect-square bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-[3rem] md:rounded-[4.5rem] rotate-6 shadow-2xl shadow-purple-500/30"></div>

                        <div className="absolute inset-0 bg-zinc-900 rounded-[2.5rem] md:rounded-[4rem] -rotate-3 overflow-hidden border border-white/10">
                            <img
                                src="/avatar.jpg"
                                alt="Барабаш Евгений"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}