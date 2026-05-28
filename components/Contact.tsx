export default function Contact() {
    const email = "sasus1221@email.com";
    const phone = "+375 (25) 991-93-49";
    const telegram = "https://t.me/I_am_a_GOAT";
    const tgUsername = "@I_am_a_GOAT";

    return (
        <section id="contact" className="py-16 md:py-24 bg-zinc-950 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-5 md:px-6 text-center">
                {/* Заголовок */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
                    Давайте работать вместе
                </h2>

                <p className="text-lg md:text-xl text-zinc-400 mb-12 md:mb-16 max-w-2xl mx-auto">
                    Готов обсудить ваш проект или начать обучение
                </p>

                {/* Карточки */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">

                    {/* Email */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col items-center group">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl flex items-center justify-center mb-5 md:mb-6 border border-zinc-700 group-hover:border-blue-500/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2.01 2.01 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2" />
                            </svg>
                        </div>
                        <div className="text-lg md:text-xl font-medium mb-1">Email</div>
                        <div className="text-zinc-400 text-sm md:text-base break-all text-center">{email}</div>
                    </div>

                    {/* Телефон */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col items-center group">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl flex items-center justify-center mb-5 md:mb-6 border border-zinc-700 group-hover:border-emerald-500/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2 2 2 0 01-2-2 2 2 0 01-2-2 2 2 0 012-2 2 2 0 01-2-2 2 2 0 012-2 2 2 0 01-2-2 2 2 0 012-2z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 15l-4-4-4 4M15 11l-4 4" />
                            </svg>
                        </div>
                        <div className="text-lg md:text-xl font-medium mb-1">Телефон</div>
                        <div className="text-zinc-400 text-sm md:text-base text-center">{phone}</div>
                    </div>

                    {/* Telegram */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col items-center group">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-sky-500/10 to-blue-600/10 rounded-2xl flex items-center justify-center mb-5 md:mb-6 border border-zinc-700 group-hover:border-sky-400/30 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4L4 8l8 4 8-4-8-4z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8v8l8 4 8-4V8" />
                            </svg>
                        </div>
                        <div className="text-lg md:text-xl font-medium mb-1">Telegram</div>
                        <div className="text-sky-400 font-medium text-sm md:text-base">{tgUsername}</div>
                    </div>
                </div>

                {/* Большая кнопка */}
                <a
                    href={telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:via-blue-700 hover:to-indigo-700 text-white text-lg md:text-xl font-medium px-8 md:px-12 py-5 md:py-6 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-sky-500/40 mx-auto"
                >
                    ✉️ Написать в Telegram
                </a>

                <p className="text-zinc-500 text-sm mt-10 md:mt-12">
                    Буду рад вашему сообщению ❤️
                </p>
            </div>
        </section>
    );
}