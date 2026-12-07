import { MessageCircleOff } from 'lucide-react'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Seo from '../components/seo/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="flex min-h-screen items-center justify-center pt-24">
        <Container className="text-center">
          <MessageCircleOff className="mx-auto size-14 text-ink-soft" strokeWidth={1.5} aria-hidden="true" />
          <h1 className="mt-6 text-3xl font-semibold text-ink">Page not found</h1>
          <p className="mt-3 text-ink-soft">The page you're looking for doesn't exist or has moved.</p>
          <Button to="/" className="mt-8">
            Back to Home
          </Button>
        </Container>
      </section>
    </>
  )
}
