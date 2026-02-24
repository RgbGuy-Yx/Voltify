import { useState } from "react";
import Layout from "../components/layout";
import ThumbnailGenerator from "../components/thumbnail-generator/thumbnail-generator";
import PreviewPanel from "../components/thumbnail-generator/preview-panel";
import axiosInstance from "../utils/axiosInstance";

export default function GeneratePage() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        user_prompt: "",
    });

    const [loading, setLoading] = useState(false);
    const [generatedThumbnail, setGeneratedThumbnail] = useState(null);
    const [error, setError] = useState("");

    const handleFormChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleGenerate = async (e) => {
        e?.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await axiosInstance.post("/thumbnails", formData);
            setGeneratedThumbnail(res.data.thumbnail);
        } catch (error) {
            setError(error.response?.data?.message || "Generation failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="py-10 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 relative">
                {/* Blue Accent Spots */}
                <div className="absolute top-10 -left-20 w-80 h-80 bg-blue-500/25 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-20 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute top-80 right-0 w-72 h-72 bg-blue-400/15 rounded-full blur-2xl pointer-events-none"></div>

                {/* Header */}
                <div className="mb-10 relative z-10">
                    <h1 className="text-3xl md:text-4xl font-semibold text-gray-100 mb-2">
                        Generate Thumbnail
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Configure your AI thumbnail and preview it in real-time
                    </p>
                    {error && (
                        <p className="text-red-400 text-sm mt-2">{error}</p>
                    )}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Left Column - Controls (40%) */}
                    <div className="lg:col-span-2">
                        <ThumbnailGenerator
                            formData={formData}
                            onFormChange={handleFormChange}
                            onGenerate={handleGenerate}
                            loading={loading}
                        />
                    </div>

                    {/* Right Column - Preview (60%) */}
                    <div className="lg:col-span-3">
                        <PreviewPanel
                            previewImage={generatedThumbnail?.image_url || null}
                            isGenerating={loading}
                            aspectRatio={formData.aspect_ratio}
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
