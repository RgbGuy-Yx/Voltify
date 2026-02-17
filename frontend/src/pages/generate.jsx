import { useState } from "react";
import Layout from "../components/layout";
import ThumbnailGenerator from "../components/thumbnail-generator/thumbnail-generator";
import PreviewPanel from "../components/thumbnail-generator/preview-panel";

export default function GeneratePage() {
    const [formData, setFormData] = useState({
        title: "",
        aspectRatio: "16:9",
        style: "modern",
        colorScheme: "vibrant",
        modelTier: "basic",
        userPhoto: null,
        additionalPrompt: "",
    });

    const [previewImage, setPreviewImage] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleFormChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleGenerate = () => {
        // Placeholder for API integration
        setIsGenerating(true);
        console.log("Generating thumbnail with:", formData);
        
        // Simulate generation
        setTimeout(() => {
            setIsGenerating(false);
            // setPreviewImage(generatedImage); // Will be set by API response
        }, 2000);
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
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Left Column - Controls (40%) */}
                    <div className="lg:col-span-2">
                        <ThumbnailGenerator
                            formData={formData}
                            onFormChange={handleFormChange}
                            onGenerate={handleGenerate}
                            isGenerating={isGenerating}
                        />
                    </div>

                    {/* Right Column - Preview (60%) */}
                    <div className="lg:col-span-3">
                        <PreviewPanel
                            previewImage={previewImage}
                            isGenerating={isGenerating}
                            aspectRatio={formData.aspectRatio}
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
