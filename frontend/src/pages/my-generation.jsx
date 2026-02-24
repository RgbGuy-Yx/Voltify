import { useEffect, useMemo, useState } from "react";
import { Download, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/layout";
import axiosInstance from "../utils/axiosInstance";

export default function MyGenerationPage() {
    const [thumbnails, setThumbnails] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const skeletonItems = useMemo(() => Array.from({ length: 6 }), []);

    const handleDelete = async (thumbnailId) => {
        try {
            await axiosInstance.delete(`/thumbnails/${thumbnailId}`);
            setThumbnails((prev) => prev.filter((item) => item._id !== thumbnailId));
        } catch (error) {
            const backendMessage = error?.response?.data?.message;
            console.error("Delete failed:", backendMessage || error);
        }
    };

    useEffect(() => {
        const fetchThumbnails = async () => {
            setIsLoading(true);
            setErrorMessage("");

            try {
                const response = await axiosInstance.get("/thumbnails");
                setThumbnails(response.data?.thumbnails || []);
            } catch (error) {
                const backendMessage = error?.response?.data?.message;
                setErrorMessage(backendMessage || "Failed to load thumbnails.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchThumbnails();
    }, []);

    // Skeleton Loader Component
    const SkeletonCard = () => (
        <div className="bg-gray-800 rounded-2xl overflow-hidden animate-pulse">
            <div className="w-full h-48 bg-gray-700" />
            <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
                <div className="h-3 bg-gray-700 rounded w-2/3" />
            </div>
        </div>
    );

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skeletonItems.map((_, index) => (
                        <SkeletonCard key={`skeleton-${index}`} />
                    ))}
                </div>
            );
        }

        if (errorMessage) {
            return (
                <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                    <h2 className="text-3xl font-bold text-red-400 mb-3">Error</h2>
                    <p className="text-gray-400 mb-8">{errorMessage}</p>
                </div>
            );
        }

        if (thumbnails.length === 0) {
            return (
                <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                    <h2 className="text-3xl font-bold text-gray-100 mb-3">
                        No thumbnails generated yet.
                    </h2>
                    <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
                        Start creating your first thumbnail from the Generate page.
                    </p>
                    <Link
                        to="/generate"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
                    >
                        Create First Thumbnail
                    </Link>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {thumbnails.map((thumbnail) => (
                    <div
                        key={thumbnail._id}
                        className="group rounded-2xl overflow-hidden bg-gray-800 border border-gray-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02]"
                    >
                        <div className="relative w-full h-48 bg-gray-700 overflow-hidden">
                            <img
                                src={thumbnail.cloudinary_image_url || thumbnail.image_url}
                                alt={thumbnail.title}
                                className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-110"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-100 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                                {thumbnail.title}
                            </h3>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">Style:</span>
                                    <span className="text-sm text-gray-300 font-medium">
                                        {thumbnail.style}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">Color:</span>
                                    <span className="text-sm text-gray-300 font-medium capitalize">
                                        {thumbnail.color_scheme}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-4">
                                <Link
                                    to={`/yt-preview/${thumbnail._id}?thumbnail_url=${encodeURIComponent(
                                        thumbnail.cloudinary_image_url || thumbnail.image_url || ""
                                    )}&title=${encodeURIComponent(thumbnail.title || "")}`}
                                    state={{ thumbnail }}
                                    aria-label="Preview thumbnail"
                                    className="inline-flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 transition-colors w-9 h-9"
                                >
                                    <Eye className="w-4 h-4" />
                                </Link>
                                <a
                                    href={thumbnail.cloudinary_image_url || thumbnail.image_url}
                                    download
                                    aria-label="Download thumbnail"
                                    className="inline-flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:text-white hover:border-blue-500 transition-colors w-9 h-9"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(thumbnail._id)}
                                    aria-label="Delete thumbnail"
                                    className="inline-flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:text-red-400 hover:border-red-500 transition-colors w-9 h-9"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <Layout>
            <div className="py-10 md:py-16 max-w-7xl mx-auto px-4 sm:px-6">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-3">
                        My Generation
                    </h1>
                    <p className="text-gray-400 text-lg">Placeholder subtitle text.</p>
                </div>

                {renderContent()}
            </div>
        </Layout>
    );
}
