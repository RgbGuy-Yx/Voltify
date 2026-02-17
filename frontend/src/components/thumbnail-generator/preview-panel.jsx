import { ImageIcon, Loader2 } from "lucide-react";

export default function PreviewPanel({ previewImage, isGenerating, aspectRatio }) {
    // Calculate aspect ratio dimensions for preview
    const getAspectRatioDimensions = (ratio) => {
        switch (ratio) {
            case "16:9":
                return "w-full aspect-video";
            case "1:1":
                return "w-full max-w-sm aspect-square mx-auto";
            case "9:16":
                return "w-64 aspect-[9/16] mx-auto";
            default:
                return "w-full aspect-video";
        }
    };

    return (
        <div className="relative">
            <div className="relative bg-gray-950 border border-gray-700 rounded-lg p-6 min-h-[450px] flex flex-col items-center justify-center overflow-hidden">
                {previewImage ? (
                    <div
                        className={`flex items-center justify-center ${
                            aspectRatio === "9:16" ? "" : "w-full"
                        } ${getAspectRatioDimensions(aspectRatio)}`}
                    >
                        <img
                            src={previewImage}
                            alt="Generated Thumbnail"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                ) : (
                    <div className="text-center space-y-4 w-full h-full flex flex-col items-center justify-center">
                        {/* Preview Container with Dashed Border */}
                        <div
                            className={`border-2 border-dashed border-gray-700 rounded-lg bg-gray-900/30 flex items-center justify-center ${
                                aspectRatio === "9:16" ? "" : "w-full"
                            } ${getAspectRatioDimensions(aspectRatio)}`}
                        >
                            {/* Placeholder Icon */}
                            <div className="text-center space-y-2">
                                <div className="flex justify-center">
                                    {isGenerating ? (
                                        <Loader2 className="w-8 h-8 text-gray-600 animate-spin" />
                                    ) : (
                                        <ImageIcon className="w-8 h-8 text-gray-600" />
                                    )}
                                </div>
                                <p className="text-xs text-gray-500">
                                    {aspectRatio}
                                </p>
                            </div>
                        </div>

                        <h3 className="text-lg font-medium text-gray-100">
                            {isGenerating
                                ? "Generating..."
                                : "Preview"}
                        </h3>
                        <p className="text-gray-500 text-sm max-w-sm mx-auto">
                            {isGenerating
                                ? "Creating your thumbnail"
                                : "Fill the form and generate your thumbnail"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
