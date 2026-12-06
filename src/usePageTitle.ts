import { useEffect } from 'react'
import { pageTitle } from './data/meta'

/** Sets document.title for the current page. Pass nothing for the home page. */
export default function usePageTitle(name?: string) {
  useEffect(() => {
    document.title = pageTitle(name)
  }, [name])
}
