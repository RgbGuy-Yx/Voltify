import { useState } from "react";
import { Upload, X } from "lucide-react";

export default function FileUpload({ label, onChange, fileName }) {
    const [isDragActive, setIsDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragActive(true);
        } else if (e.type === "dragleave") {
            setIsDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith("image/")) {
                onChange(file);
            }
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            onChange(e.target.files[0]);
        }
    };

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                {label}
            </label>
            <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-lg p-4 text-center transition ${
                    isDragActive
                        ? "border-gray-500 bg-gray-900/50"
                        : "border-gray-700 bg-gray-950"
                }`}
            >
                <input
                    type="file"
                    onChange={handleChange}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center justify-center py-3">
                    <Upload className="w-5 h-5 text-gray-500 mb-2" />
                    <p className="text-sm text-gray-400">
                        {fileName ? (
                            <>
                                <span className="text-gray-200 font-medium">
                                    {fileName}
                                </span>
                            </>
                        ) : (
                            <>
                                <span className="text-gray-200">
                                    Drag or click to upload
                                </span>
                            </>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
