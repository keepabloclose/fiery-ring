import Link from 'next/link'
import { Play, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getTrendingVideos } from '@/actions/video-actions'
import { VideoGrid } from '@/components/feature/video-grid'

import { getSystemSettings } from '@/actions/settings-actions'
import { LiveHero } from '@/components/feature/live-hero'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const trendingVideos = await getTrendingVideos()
  const settings = await getSystemSettings()

  // Split into categories for demo
  const valores = trendingVideos.slice(0, 5)
  const politica = trendingVideos.slice(5)

  return (
    <div className="relative min-h-screen pb-20">
      {/* Hero Section - Switch based on Live Status */}
      {settings.isLive ? (
        <LiveHero settings={settings} />
      ) : (
        <div className="relative h-[85vh] w-full">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1600&q=80"
              alt="Hero Background"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-[30%] left-4 md:left-16 max-w-xl">
            <div className="mb-4 inline-flex items-center rounded-sm bg-primary/20 px-2 py-1 text-xs font-bold text-primary uppercase">
              Original de Legado
            </div>
            <h1 className="mb-4 text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg">
              LEGADO
            </h1>
            <p className="mb-6 text-lg text-gray-200 drop-shadow-md">
              La historia de quienes defienden sus raíces, su fe y su libertad frente a un mundo que intenta borrarlas.
            </p>
            <div className="flex gap-4">
              <Link href={`/watch/${trendingVideos[0]?.id || '#'}`}>
                <Button size="lg" className="bg-white text-black hover:bg-white/90">
                  <Play className="mr-2 h-5 w-5 fill-current" />
                  Reproducir
                </Button>
              </Link>
              <Button size="lg" variant="secondary" className="bg-gray-500/30 text-white hover:bg-gray-500/40 backdrop-blur-sm">
                <Info className="mr-2 h-5 w-5" />
                Más Información
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content Rows */}
      <div className={`relative z-10 space-y-12 pl-4 md:pl-16 ${settings.isLive ? 'mt-12' : '-mt-32'}`}>
        <VideoGrid title="Tendencias en Legado" videos={valores} />
        {politica.length > 0 && <VideoGrid title="Actualidad Política" videos={politica} />}
      </div>
    </div>
  )
}
