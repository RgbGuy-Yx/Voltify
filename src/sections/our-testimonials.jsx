import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";

export default function OurTestimonials() {
    const testimonials = [
        { quote: "Voltify increased my YouTube CTR by 40% in the first month. The AI understands what makes thumbnails pop!", name: "Marcus Chen", role: "YouTube Creator (250K subs)", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", },
        { quote: "Finally, professional thumbnails without hours of design work. Every thumbnail gets comments about the quality!", name: "Sarah Johnson", role: "Vlogger", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200", },
        { quote: "My blog engagement skyrocketed. The AI-generated featured images are converting better than anything I made manually.", name: "David Kumar", role: "Tech Blogger", image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60", },
        { quote: "Worth every penny. I save 10+ hours weeklyand my thumbnails actually get clicks. Game changer for my channel.", name: "Emma Wilson", role: "Content Creator", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60", },
        { quote: "The optimization suggestions are insane. I've tested them and CTR improvements are real and measurable.", name: "James Park", role: "YouTuber", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop", },
        { quote: "As a creator managing 5 channels, Voltify saved my sanity. Professional thumbnails in seconds, not hours.", name: "Lisa Rodriguez", role: "Multi-channel Creator", image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/userImage/userImage1.png", },
    ];

    return (
        <section className="flex flex-col items-center" id="testimonials">
            <SectionTitle title="Loved by Creators Worldwide" description="See how Voltify is boosting engagement and saving time for creators everywhere." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-18 max-w-6xl mx-auto">
                {testimonials.map((testimonial, index) => (
                    <motion.div key={testimonial.name} className="group border border-slate-800 p-6 rounded-xl"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <p className="text-slate-100 text-base">{testimonial.quote}</p>
                        <div className="flex items-center gap-3 mt-8 group-hover:-translate-y-1 duration-300">
                            <img className="size-10 rounded-full" src={testimonial.image} alt="user image" />
                            <div>
                                <h2 className="text-gray-200 font-medium">
                                    {testimonial.name}
                                </h2>
                                <p className="text-blue-400">{testimonial.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}