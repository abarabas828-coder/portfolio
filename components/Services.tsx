import {
    Globe,
    Palette,
    GraduationCap,
    Zap
} from 'lucide-react';

export default function Services() {
    const services = [
        {
            icon: Globe,
            title: "Веб-разработка",
            desc: "Современные высокопроизводительные сайты и веб-приложения на React и Next.js",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            icon: Palette,
            title: "UI/UX Дизайн",
            desc: "Красивые и интуитивно понятные интерфейсы, которые повышают конверсию",
            gradient: "from-purple-500 to-pink-500"
        },
        {
            icon: GraduationCap,
            title: "Менторство & Репетиторство",
            desc: "Индивидуальное обучение программированию. Уже помог 30+ ученикам войти в профессию",
            gradient: "from-amber-500 to-orange-500"
        },
        {
            icon: Zap,
            title: "Технический аудит",
            desc: "Глубокий анализ и оптимизация существующих проектов. Ускорение и улучшение UX",
            gradient: "from-emerald-500 to-teal-500"
        }
    ];

    return (
        <section id="services" className="py-20 md:py-28 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 md:px-6">

                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
                        Услуги
                    </h2>
                    <p className="text-xl md:text-2xl text-zinc-400">Что я могу сделать для вас</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-zinc-900/50 border border-white/5 rounded-3xl p-8 md:p-10
                           hover:border-white/20 hover:-translate-y-3 transition-all duration-500"
                            >
                                {/* Иконка */}
                                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${service.gradient}
                                flex items-center justify-center mb-6 md:mb-8
                                group-hover:scale-110 transition-transform duration-500`}>
                                    <Icon size={36} className="md:size-[42]" strokeWidth={1.8} />
                                </div>

                                <h3 className="text-xl md:text-2xl font-semibold mb-4 tracking-tight">
                                    {service.title}
                                </h3>

                                <p className="text-zinc-400 leading-relaxed text-[15px] md:text-[17px]">
                                    {service.desc}
                                </p>

                                <div className="absolute bottom-6 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-blue-500/50 transition-colors" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}