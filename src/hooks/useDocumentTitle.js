import { useEffect } from 'react'

const BASE_TITLE = 'Kisii University — Student Services'

/**
 * Sets document.title for the current page.
 * Automatically restores the base title when the component unmounts.
 *
 * @param {string} pageTitle  Specific page name, e.g. "Sign in"
 */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    const previous = document.title
    document.title = pageTitle ? `${pageTitle} | ${BASE_TITLE}` : BASE_TITLE
    return () => {
      document.title = previous
    }
  }, [pageTitle])
}
