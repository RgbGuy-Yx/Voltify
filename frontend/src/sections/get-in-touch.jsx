import SectionTitle from "../components/section-title";
import { ArrowUpRight, SendIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";

export default function GetInTouch() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");
        setIsSubmitting(true);

        try {
            const response = await axiosInstance.post("/contact", {
                name,
                email,
                message,
            });

            if (response?.data?.success) {
                setSuccessMessage(response.data.message || "Message sent successfully.");
                setName("");
                setEmail("");
                setMessage("");
                return;
            }

            setErrorMessage("Failed to send message.");
        } catch (error) {
            setErrorMessage(error?.response?.data?.message || "Failed to send message.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="flex flex-col items-center" id="contact">
            <SectionTitle title="Have Questions?" description="Reach out to us - we're here to help you create stunning thumbnails and boost your channel's success." />
            <form onSubmit={handleSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-3xl mx-auto text-slate-400 mt-16 w-full' >
                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <label className='font-medium text-slate-200'>Your name</label>
                    <input
                        name='name'
                        type="text"
                        placeholder='Enter your name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className='w-full mt-2 p-3 outline-none border border-slate-700 rounded-lg focus-within:ring-1 transition focus:ring-blue-600'
                    />
                </motion.div>

                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    <label className='font-medium text-slate-200'>Email id</label>
                    <input
                        name='email'
                        type="email"
                        placeholder='Enter your email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='w-full mt-2 p-3 outline-none border border-slate-700 rounded-lg focus-within:ring-1 transition focus:ring-blue-600'
                    />
                </motion.div>

                <motion.div className='sm:col-span-2'
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    <label className='font-medium text-slate-200'>Message</label>
                    <textarea
                        name='message'
                        rows={8}
                        placeholder='Enter your message'
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className='resize-none w-full mt-2 p-3 outline-none rounded-lg focus-within:ring-1 transition focus:ring-blue-600 border border-slate-700'
                    />
                </motion.div>

                <motion.button type='submit' disabled={isSubmitting} className='w-max flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white px-8 py-3 rounded-full'
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    {isSubmitting ? "Submitting..." : "Submit"}
                    <ArrowUpRight className="size-4.5" />
                </motion.button>

                {successMessage && (
                    <p className='sm:col-span-2 text-green-400 text-sm'>
                        {successMessage}
                    </p>
                )}

                {errorMessage && (
                    <p className='sm:col-span-2 text-red-400 text-sm'>
                        {errorMessage}
                    </p>
                )}
            </form>
        </section>
    );
}