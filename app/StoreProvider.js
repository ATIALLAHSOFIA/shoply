'use client'
import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../lib/store'
import { setWishlist } from '../lib/features/wishlist/wishlistSlice'

const WISHLIST_KEY = 'wishlist'

export default function StoreProvider({ children }) {
  const storeRef = useRef(undefined)
  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore()
  }

  // Load the wishlist from localStorage after mount (avoids hydration mismatch), then save on changes
  useEffect(() => {
    const store = storeRef.current
    let saved = []
    try {
      const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY))
      if (Array.isArray(parsed)) saved = parsed
    } catch {}
    store.dispatch(setWishlist(saved))

    let prev = store.getState().wishlist.productIds
    return store.subscribe(() => {
      const ids = store.getState().wishlist.productIds
      if (ids === prev) return
      prev = ids
      try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids))
      } catch {}
    })
  }, [])

  return <Provider store={storeRef.current}>{children}</Provider>
}
