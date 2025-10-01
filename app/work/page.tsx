import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WorkGallery } from "@/components/work-gallery"

export default function WorkPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <WorkGallery />
      <Footer />
    </main>
  )
}
