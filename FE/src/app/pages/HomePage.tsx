import NewsSection from "../../features/NewsSection/NewsSection"
import DefaultLayout from "../../shared/Layouts/DefaultLayouts"
import Hero from "../../shared/ui/Hero"
import Partners from "../../shared/ui/Partners/Partners"

function HomePage() {
  return (
    <DefaultLayout withPadding={false}>
      <Hero />
      <Partners />
      <NewsSection />
    </DefaultLayout>
  )
}

export default HomePage