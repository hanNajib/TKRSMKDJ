import Footer from "../ui/Footer";
import Navbar from "../ui/Navbar/Navbar";

export default function DefaultLayout({ children, withPadding = true }: { children: React.ReactNode, withPadding?: boolean }) {
    return (
        <>
            <Navbar />
              <main className={`${withPadding ? 'pt-16' : ''}`}>
                 {children}
              </main>
            <Footer />
        </>
    )
}