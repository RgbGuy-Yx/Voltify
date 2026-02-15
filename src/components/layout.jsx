import Navbar from "./navbar";
import Footer from "./footer";

export default function Layout({ children }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow px-6 md:px-16 lg:px-24 xl:px-32">
                {children}
            </main>
            <Footer />
        </div>
    );
}
