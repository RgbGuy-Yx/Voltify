import { Loader2 } from "lucide-react";
import FormInput from "./form-input";
import AspectRatioSelector from "./aspect-ratio-selector";
import StyleSelector from "./style-selector";
import ColorSchemePicker from "./color-scheme-picker";
import FormTextarea from "./form-textarea";

export default function ThumbnailGenerator({
    formData,
    onFormChange,
    onGenerate,
    loading,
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
                    value={formData.aspect_ratio}
                    onChange={(value) => onFormChange("aspect_ratio", value)}
                />

                {/* Thumbnail Style */}
                <StyleSelector
                    value={formData.style}
                    onChange={(value) => onFormChange("style", value)}
                />

                {/* Color Scheme */}
                <ColorSchemePicker
                    value={formData.color_scheme}
                    onChange={(value) => onFormChange("color_scheme", value)}
                />

                {/* Additional Prompt */}
                <FormTextarea
                    label="Additional Prompts"
                    value={formData.user_prompt}
                    onChange={(value) => {
                        onFormChange("user_prompt", value);
                        onFormChange("description", value);
                    }}
                    placeholder="Add specific instructions or preferences..."
                    rows={3}
                />

                {/* Generate Button */}
                <button
                    onClick={onGenerate}
                    disabled={!formData.title || loading}
                    className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition flex items-center justify-center gap-2 ${
                        loading || !formData.title
                            ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                            : "bg-gray-900 text-gray-100 border border-gray-700 hover:border-gray-600 active:bg-gray-800"
                    }`}
                >
                    {loading ? (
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
