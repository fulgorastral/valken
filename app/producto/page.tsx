import { Header } from "@/components/header"
import { Product } from "@/components/product"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function ProductPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <div className="pt-16">
                <Product />
                <Testimonials />
            </div>
            <Footer />
        </main>
    )
}
