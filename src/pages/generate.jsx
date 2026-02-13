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
            <div className="py-10 md:py-16 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10">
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
