import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/section-title";

export default function OurLatestCreation() {
    const [isHovered, setIsHovered] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [className, setClassName] = useState("");

    const sectionData = [
        {
            title: "YouTube Creators",
            description: "Generate high-CTR thumbnails that boost video views. Make designs that stop the scroll and drive engagement.",
            image: "https://cdn.siasat.com/wp-content/uploads/2022/12/Youtube-Creators.jpg",
            align: "object-center",
        },
        {
            title: "Bloggers & Writers",
            description: "Create stunning featured images and social previews. Drive traffic with eye-catching thumbnail designs.",
            image: "https://static.vecteezy.com/system/resources/previews/003/042/125/non_2x/content-writer-or-blogger-start-new-blog-writing-article-online-vector.jpg",
            align: "object-right",
        },
        {
            title: "Social Media Creators",
            description: "Design vibrant posts for Instagram, TikTok, and Twitter. Capture attention and boost engagement instantly.",
            image: "https://scaledelight.com/wp-content/uploads/2025/04/influencer-posting-social-media-1-1024x683.webp",
            align: "object-center",
        },
    ];

    useEffect(() => {
        if (isHovered) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % sectionData.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [isHovered, sectionData.length]);

    return (
        <section className="flex flex-col items-center" id="creations">
            <SectionTitle
                title="Perfect For Every Creator"
                description="Whether you create on YouTube, write blogs, or build social media presence, Voltify powers your success."
            />

            <div className="flex items-center gap-4 h-100 w-full max-w-5xl mt-18 mx-auto" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                {sectionData.map((data, index) => (
                    <motion.div key={data.title} className={`relative group flex-grow h-[400px] rounded-xl overflow-hidden ${isHovered && className ? "hover:w-full w-56" : index === activeIndex ? "w-full" : "w-56"} ${className} ${!className ? "pointer-events-none" : ""}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        onAnimationComplete={() => setClassName("transition-all duration-500")}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <img className={`h-full w-full object-cover ${data.align}`} src={data.image} alt={data.title} />
                        <div className={`absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 transition-all duration-300 ${isHovered && className ? "opacity-0 group-hover:opacity-100" : index === activeIndex ? "opacity-100" : "opacity-0"}`}>
                            <h1 className="text-3xl font-semibold">{data.title}</h1>
                            <p className="text-sm mt-2">{data.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
