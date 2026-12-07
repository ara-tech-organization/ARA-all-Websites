import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// [class$="-X"] catches a lone/trailing class; [class*="-X "] catches one
// followed by a modifier class (e.g. "service-card service-card--secondary").
// Together they match the family as a whole token without also matching
// BEM children like "service-card__title" (no space right after "-card").
const CARD_LIKE_SUFFIXES = ['card', 'pill', 'chip', 'tag']
// Section intro copy and CTAs (e.g. "ai-hero__intro", "cta__subheading",
// "text-split__body", "ai-hero__cta") reveal alongside cards/headings too.
const COPY_LIKE_SUBSTRINGS = ['__intro', '__subhead', '__desc', '__body']
const CTA_LIKE_SUFFIXES = ['cta']
const REVEAL_SELECTOR = [
  'section',
  'h1',
  'h2',
  'h3',
  ...CARD_LIKE_SUFFIXES.flatMap((suffix) => [`[class$="-${suffix}"]`, `[class*="-${suffix} "]`]),
  ...COPY_LIKE_SUBSTRINGS.map((substring) => `[class*="${substring}"]`),
  ...CTA_LIKE_SUFFIXES.flatMap((suffix) => [`[class$="__${suffix}"]`, `[class*="__${suffix} "]`]),
].join(', ')

function useScrollReveal() {
  const { pathname } = useLocation()

  // useLayoutEffect (not useEffect) so 'reveal-ready' lands before the
  // browser paints — otherwise headings flash visible for a frame first.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    document.documentElement.classList.add('reveal-ready')

    const headings = Array.from(document.querySelectorAll(REVEAL_SELECTOR)).filter(
      (el) => !el.classList.contains('is-visible'),
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    const observeIfMatching = (el) => {
      if (el.matches?.(REVEAL_SELECTOR) && !el.classList.contains('is-visible')) {
        observer.observe(el)
      }
    }

    const startObserving = () => headings.forEach((el) => observer.observe(el))

    // On the very first load the AppLoader overlay (src/main.jsx) covers the
    // screen for ~1.3s. Starting the observer immediately would let anything
    // already in view (the hero) finish its reveal transition while hidden
    // behind that overlay, so it'd already be fully visible the instant the
    // loader clears — wait for the loader's "done" signal first. On later
    // route changes the loader is long gone, so this resolves immediately.
    if (window.__appLoaderDone) {
      startObserving()
    } else {
      window.addEventListener('apploaderdone', startObserving, { once: true })
    }

    // Content that appears later (filter tabs swapping a card grid, an
    // accordion expanding, a "load more" button, etc.) renders brand-new DOM
    // nodes that this effect never saw on mount — without this they'd sit at
    // opacity: 0 forever since nothing ever observes or reveals them. Catch
    // any newly-inserted match (and its matching descendants) as it appears.
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE) continue
          observeIfMatching(node)
          node.querySelectorAll?.(REVEAL_SELECTOR).forEach(observeIfMatching)
        }
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('apploaderdone', startObserving)
    }
  }, [pathname])
}

export default useScrollReveal
