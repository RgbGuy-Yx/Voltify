import Layout from "../components/layout";

export default function AboutPage() {
    const highlights = [
        {
            title: "AI-Powered Generation",
            description:
                "Create standout YouTube thumbnails with prompt-driven visuals designed for better first impressions.",
        },
        {
            title: "Fast Workflow",
            description:
                "From idea to export in minutes with a focused interface that removes unnecessary complexity.",
        },
        {
            title: "Creator First",
            description:
                "Built for creators and teams who need consistency, speed, and quality in every thumbnail.",
        },
    ];

    return (
        <Layout>
            <section className="relative overflow-hidden py-16 md:py-24">
                <div className="relative mx-auto w-full max-w-5xl space-y-14">
                    <div className="rounded-[28px] border border-white/20 bg-white/8 p-6 shadow-[0_20px_70px_-35px_rgba(59,130,246,0.55)] backdrop-blur-xl md:p-10">
                        <header className="space-y-6 text-center">
                            <p className="mx-auto w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-slate-200 uppercase backdrop-blur-md">
                                About Us
                            </p>
                            <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
                                We build better thumbnails for modern creators
                            </h1>
                            <p className="mx-auto max-w-3xl text-slate-200/90 md:text-base">
                                Voltify is a web application focused on helping creators turn rough ideas into clean,
                                high-converting thumbnail concepts with AI and a simple workflow.
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-slate-200/90">
                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">AI Assisted</span>
                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">Fast Iteration</span>
                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">Creator Focused</span>
                            </div>
                        </header>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {highlights.map((item) => (
                            <article
                                key={item.title}
                                className="group rounded-2xl border border-white/15 bg-white/8 p-6 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.9)] backdrop-blur-lg transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/12"
                            >
                                <div className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-blue-300/90 to-indigo-300/90 opacity-80 transition group-hover:w-14" />
                                <h2 className="mb-3 text-lg font-semibold text-white">{item.title}</h2>
                                <p className="text-sm leading-relaxed text-slate-200/90">{item.description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/8 p-7 shadow-[0_20px_40px_-28px_rgba(99,102,241,0.75)] backdrop-blur-lg md:p-10">
                        <div className="grid gap-8 md:grid-cols-2">
                            <div>
                                <p className="mb-3 text-xs font-medium tracking-[0.2em] text-slate-200 uppercase">
                                    What We Believe
                                </p>
                                <h2 className="text-2xl font-semibold md:text-3xl">Simple tools create stronger ideas</h2>
                            </div>
                            <p className="text-sm leading-relaxed text-slate-200/90 md:text-base">
                                Our goal is to keep thumbnail creation clear, fast, and creative. Instead of overwhelming
                                users with complex controls, Voltify focuses on what matters most: concept quality,
                                visual clarity, and creator momentum.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
