'use client'
import PageTitle from "@/components/PageTitle";
import ProductCard from "@/components/ProductCard";
import { useSelector } from "react-redux";

export default function Wishlist() {

    const { productIds, loaded } = useSelector(state => state.wishlist);
    const products = useSelector(state => state.product.list);

    const wishlistProducts = products.filter(product => productIds.includes(product.id));

    // wait for localStorage to load so the empty state doesn't flash
    if (!loaded) {
        return <div className="min-h-[80vh]" />
    }

    return wishlistProducts.length > 0 ? (
        <div className="min-h-[70vh] mx-6 text-slate-800">
            <div className="max-w-7xl mx-auto">
                <PageTitle heading="My Wishlist" text={`${wishlistProducts.length} saved items`} path="/shop" linkText="Browse more" />
                <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
                    {wishlistProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[80vh] mx-6 flex items-center justify-center text-slate-400">
            <h1 className="text-2xl sm:text-4xl font-semibold">Your wishlist is empty</h1>
        </div>
    )
}
