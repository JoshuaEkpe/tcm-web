import { useEffect } from 'react'

// Sets the browser tab title for a page, e.g. usePageTitle('How it works')
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · The Contour Marketing`
      : 'The Contour Marketing'
  }, [title])
}
