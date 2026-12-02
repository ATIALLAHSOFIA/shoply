'use client'
import { Suspense, useEffect, useState } from "react"
import ProductCard from "@/components/ProductCard"
import { ChevronDownIcon, MoveLeftIcon, SlidersHorizontalIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"

 function ShopContent() {

    // get query params ?search=abc
    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const router = useRouter()

    const products = useSelector(state => state.product.list)

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // filters live in the URL: ?category=&min=&max=&sort=
    const category = searchParams.get('category') || ''
    const minParam = searchParams.get('min') || ''
    const maxParam = searchParams.get('max') || ''
    const sort = searchParams.get('sort') || 'newest'

    const [showFilters, setShowFilters] = useState(false)
    const [minPrice, setMinPrice] = useState(minParam)
    const [maxPrice, setMaxPrice] = useState(maxParam)

    // keep the price inputs in sync when the URL changes (e.g. back button)
    useEffect(() => {
        setMinPrice(minParam)
        setMaxPrice(maxParam)
    }, [minParam, maxParam])

    const updateParams = (updates) => {
        const params = new URLSearchParams(searchParams.toString())
        for (const [key, value] of Object.entries(updates)) {
            value ? params.set(key, value) : params.delete(key)
        }
        const query = params.toString()
        router.replace(query ? `/shop?${query}` : '/shop', { scroll: false })
    }

    const applyPrice = () => {
        if (minPrice !== minParam || maxPrice !== maxParam) {
            updateParams({ min: minPrice, max: maxPrice })
        }
    }

    const categories = [...new Set(products.map(product => product.category))]
    const min = parseFloat(minParam)
    const max = parseFloat(maxParam)

    const filteredProducts = products
        .filter(product =>
            (!search || product.name.toLowerCase().includes(search.toLowerCase())) &&
            (!category || product.category === category) &&
            (isNaN(min) || product.price >= min) &&
            (isNaN(max) || product.price <= max)
        )
        .sort((a, b) => {
            if (sort === 'price-asc') return a.price - b.price
            if (sort === 'price-desc') return b.price - a.price
            return new Date(b.createdAt) - new Date(a.createdAt)
        });

    return (
        <div className="min-h-[70vh] mx-6">
            <div className=" max-w-7xl mx-auto">
                <div className="flex items-center justify-between gap-4">
                    <h1 onClick={() => router.push('/shop')} className="text-2xl text-slate-500 my-6 flex items-center gap-2 cursor-pointer"> {search && <MoveLeftIcon size={20} />}  All <span className="text-slate-700 font-medium">Products</span></h1>
                    <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 text-sm text-slate-600 bg-slate-100 px-4 py-2 rounded-full active:scale-95 transition">
                        <SlidersHorizontalIcon size={16} /> Filters <ChevronDownIcon size={16} className={`transition ${showFilters ? 'rotate-180' : ''}`} />
                    </button>
                </div>
                <div className="flex max-lg:flex-col gap-8 xl:gap-12">
                    {/* Filters: left sidebar on desktop, collapsible on mobile */}
                    <aside className={`${showFilters ? 'flex' : 'hidden'} lg:flex flex-col gap-6 lg:w-56 shrink-0 text-sm text-slate-600 max-lg:bg-slate-50 max-lg:p-5 max-lg:rounded-lg`}>
                        <div>
                            <p className="text-slate-800 font-medium mb-3">Sort by</p>
                            <select value={sort} onChange={(e) => updateParams({ sort: e.target.value === 'newest' ? '' : e.target.value })} className="p-2 px-4 outline-none border border-slate-200 rounded w-full bg-white">
                                <option value="newest">Newest</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                        </div>
                        <div>
                            <p className="text-slate-800 font-medium mb-3">Category</p>
                            <div className="flex lg:flex-col flex-wrap gap-2">
                                {['', ...categories].map((item) => (
                                    <button key={item || 'all'} onClick={() => updateParams({ category: item })} className={`text-left px-4 py-1.5 rounded-full transition ${category === item ? 'bg-slate-800 text-white' : 'hover:bg-slate-100 max-lg:bg-white'}`}>
                                        {item || 'All'}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="text-slate-800 font-medium mb-3">Price ({currency})</p>
                            <form onSubmit={(e) => { e.preventDefault(); applyPrice() }} className="flex items-center gap-2">
                                <input type="number" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} onBlur={applyPrice} className="p-2 px-3 outline-none border border-slate-200 rounded w-full bg-white" />
                                <span>-</span>
                                <input type="number" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} onBlur={applyPrice} className="p-2 px-3 outline-none border border-slate-200 rounded w-full bg-white" />
                                <button type="submit" className="hidden" />
                            </form>
                        </div>
                        {(category || minParam || maxParam || sort !== 'newest') && (
                            <button onClick={() => updateParams({ category: '', min: '', max: '', sort: '' })} className="text-left text-black hover:underline">
                                Clear filters
                            </button>
                        )}
                    </aside>

                    <div className="flex-1">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
                                {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                            </div>
                        ) : (
                            <p className="text-slate-400 text-xl font-semibold text-center py-20 mb-32">No products match these filters</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}


export default function Shop() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}