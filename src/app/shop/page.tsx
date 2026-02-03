
import { db } from '@/lib/db'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ShopPage() {
    let products = []
    try {
        products = await db.product.findMany({
            orderBy: { createdAt: 'desc' }
        })
    } catch (error) {
        console.error("Error loading products:", error)
        // Return empty or error state if db fails (likely due to stale client)
    }

    return (
        <div className="min-h-screen bg-black pt-24 px-6 md:px-12 pb-12">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header Brutalista */}
                <div className="border-b-4 border-white pb-6 flex justify-between items-end">
                    <div>
                        <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter font-mono">
                            SUMINISTROS
                        </h1>
                        <p className="text-xl text-primary font-mono mt-2 uppercase tracking-widest">
                            Equipamiento para la resistencia
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group border-2 border-zinc-800 hover:border-white bg-zinc-950 transition-colors duration-300 flex flex-col h-full relative">
                            {/* Stock Badge */}
                            <div className="absolute top-2 left-2 z-10 bg-black border border-white text-white text-[10px] font-bold px-2 py-1 font-mono uppercase">
                                STOCK: {product.stock}
                            </div>

                            <div className="aspect-square w-full overflow-hidden border-b-2 border-zinc-800 group-hover:border-white p-8 bg-zinc-900/50">
                                <img
                                    src={product.image || '/placeholder.png'}
                                    alt={product.name}
                                    className="object-contain w-full h-full mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500"
                                />
                            </div>

                            <div className="p-4 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="text-lg font-bold text-white font-mono uppercase leading-tight group-hover:text-primary transition-colors">
                                        {product.name}
                                    </h2>
                                    <span className="text-xl font-bold text-white font-mono">
                                        ${product.price}
                                    </span>
                                </div>
                                <p className="text-zinc-500 font-mono text-xs mb-4 flex-1 uppercase">
                                    {product.description}
                                </p>
                                <Button className="w-full rounded-none bg-primary text-white hover:bg-red-700 font-bold uppercase font-mono border-2 border-transparent">
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    ADQUIRIR
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
