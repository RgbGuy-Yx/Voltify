import { Link, useLocation, useParams } from "react-router-dom";
import { useMemo } from "react";
import { Download } from "lucide-react";
import Layout from "../components/layout";
import { dummyThumbnails } from "../../assets/assets";

export default function ThumbnailPreviewPage() {
    const { thumbnailId } = useParams();
    const location = useLocation();
    const stateThumbnail = location.state?.thumbnail;

    const thumbnail = useMemo(() => {
        if (stateThumbnail?._id === thumbnailId) {
            return stateThumbnail;
        }

        return dummyThumbnails.find((item) => item._id === thumbnailId);
    }, [stateThumbnail, thumbnailId]);

    if (!thumbnail) {
        return (
            <Layout>
                <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    <h1 className="text-3xl font-bold text-gray-100 mb-4">
                        Thumbnail not found
                    </h1>
                    <p className="text-gray-400 mb-8">
                        The thumbnail you are looking for is unavailable or was deleted.
                    </p>
                    <Link
                        to="/my-generation"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                    >
                        Back to My Generation
                    </Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="py-10 md:py-16 max-w-5xl mx-auto px-4 sm:px-6">
                <div className="mb-10">
                    <Link
                        to="/my-generation"
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200"
                    >
                        Back to My Generation
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-100 mt-4">
                        {thumbnail.title}
                    </h1>
                    <p className="text-gray-400 mt-2">
                        Preview your generated thumbnail at full size.
                    </p>
                </div>

                <div className="rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
                    <img
                        src={thumbnail.image_url}
                        alt={thumbnail.title}
                        className="w-full h-auto object-cover"
                    />
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                    <a
                        href={thumbnail.image_url}
                        download
                        aria-label="Download thumbnail"
                        className="inline-flex items-center gap-2 text-sm border border-gray-700 text-gray-200 hover:text-white hover:border-blue-500 px-4 py-2 rounded-full transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        Download
                    </a>
                </div>
            </div>
        </Layout>
    );
}
