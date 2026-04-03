import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home";
import GeneratePage from "./pages/generate";
import MyGenerationPage from "./pages/my-generation";
import ThumbnailPreviewPage from "./pages/thumbnail-preview";
import YtPreviewPage from "./pages/yt-preview";
import CommunityPage from "./pages/community";
import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import AboutPage from "./pages/about";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/generate" element={<GeneratePage />} />
            <Route path="/my-generation" element={<MyGenerationPage />} />
            <Route path="/my-generation/:thumbnailId" element={<ThumbnailPreviewPage />} />
            <Route path="/yt-preview/:thumbnailId" element={<YtPreviewPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
        </Routes>
    );
}