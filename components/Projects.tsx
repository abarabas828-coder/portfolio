export default function Projects() {
    const projects = [
        {
            title: "SchoolManagement24",
            subtitle: "Система учёта посещаемости и успеваемости",
            desc: "Полноценная платформа для школ с панелью управления, системой оценок, посещаемостью и отчётами. Разработана для ГУО СШ №24 г. Бобруйска.",
            image: "/projects/school.jpg",
            tags: ["Next.js", "TypeScript", "Tailwind", "Prisma"]
        },
        {
            title: "Aether Fitness",
            subtitle: "Фитнес-платформа нового поколения",
            desc: "Современный сайт для фитнес-тренеров и спортсменов. Персонализированные тренировки, тарифы, личный кабинет и мощный лендинг.",
            image: "/projects/aether.jpg",
            tags: ["Next.js", "Framer Motion", "Tailwind", "TypeScript"]
        }
    ];

    return (
        <section id="projects" className="py-20 md:py-28 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-5 md:px-6">
                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
                        Проекты
                    </h2>
                    <p className="text-xl md:text-2xl text-zinc-400">Последние работы</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500"
                        >
                            {/* Изображение проекта */}
                            <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            </div>

                            {/* Контент */}
                            <div className="p-6 md:p-8">
                                <h3 className="text-2xl md:text-3xl font-semibold mb-1">
                                    {project.title}
                                </h3>
                                <p className="text-blue-400 mb-4 text-sm md:text-base">
                                    {project.subtitle}
                                </p>

                                <p className="text-zinc-400 mb-8 leading-relaxed text-[15px] md:text-base">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-3 md:px-4 py-1.5 bg-white/5 rounded-full text-zinc-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12 md:mt-16">
                    <p className="text-zinc-500 text-base md:text-lg">
                        Больше проектов можно посмотреть, связавшись со мной
                    </p>
                </div>
            </div>
        </section>
    );
}