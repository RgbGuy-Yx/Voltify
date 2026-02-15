import { Loader2 } from "lucide-react";
import FormInput from "./form-input";
import AspectRatioSelector from "./aspect-ratio-selector";
import StyleSelector from "./style-selector";
import ColorSchemePicker from "./color-scheme-picker";
import FileUpload from "./file-upload";
import FormTextarea from "./form-textarea";
import ModelTierSelector from "./model-tier-selector";

export default function ThumbnailGenerator({
    formData,
    onFormChange,
    onGenerate,
    isGenerating,
}) {
    return (
        <div className="bg-gray-950 border border-gray-700 rounded-lg p-6 space-y-5">
            {/* Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-100 mb-1">
                    Create Thumbnail
                </h2>
                <p className="text-sm text-gray-500">
                    Configure options and generate
                </p>
            </div>

            {/* Form */}
            <div className="space-y-5">
                {/* Title Input */}
                <FormInput
                    label="Title or Topic"
                    value={formData.title}
                    onChange={(value) => onFormChange("title", value)}
                    placeholder="e.g, 10 Tips for Better Sleep"
                    maxLength={100}
                />

                {/* Aspect Ratio */}
                <AspectRatioSelector
                    value={formData.aspectRatio}
                    onChange={(value) => onFormChange("aspectRatio", value)}
                />

                {/* Thumbnail Style */}
                <StyleSelector
                    value={formData.style}
                    onChange={(value) => onFormChange("style", value)}
                />

                {/* Color Scheme */}
                <ColorSchemePicker
                    value={formData.colorScheme}
                    onChange={(value) => onFormChange("colorScheme", value)}
                />

                {/* Model Tier Selector */}
                <ModelTierSelector
                    value={formData.modelTier}
                    onChange={(value) => onFormChange("modelTier", value)}
                />

                {/* File Upload - Only show for Premium */}
                {formData.modelTier === "premium" && (
                    <FileUpload
                        label="Upload Your Photo"
                        onChange={(file) => onFormChange("userPhoto", file)}
                        fileName={
                            formData.userPhoto
                                ? formData.userPhoto.name
                                : null
                        }
                    />
                )}

                {/* Additional Prompt */}
                <FormTextarea
                    label="Additional Prompts"
                    value={formData.additionalPrompt}
                    onChange={(value) =>
                        onFormChange("additionalPrompt", value)
                    }
                    placeholder="Add specific instructions or preferences..."
                    rows={3}
                />

                {/* Generate Button */}
                <button
                    onClick={onGenerate}
                    disabled={!formData.title || isGenerating}
                    className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition flex items-center justify-center gap-2 ${
                        isGenerating || !formData.title
                            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                            : "bg-gray-900 text-gray-100 border border-gray-700 hover:border-gray-600 active:bg-gray-800"
                    }`}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Generating
                        </>
                    ) : (
                        <>Generate</>
                    )}
                </button>
            </div>
        </div>
    );
}
