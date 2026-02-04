'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateStreamSettings } from '@/actions/settings-actions'
import { Radio, Mic, Tv, Save, Power } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StreamControlPanel({ settings }: { settings: any }) {
    const [isLive, setIsLive] = useState(settings.isLive)
    const [title, setTitle] = useState(settings.liveTitle || '')
    const [url, setUrl] = useState(settings.liveUrl || '')
    const [loading, setLoading] = useState(false)

    async function handleSave() {
        setLoading(true)
        try {
            await updateStreamSettings(isLive, title, url)
        } catch (error) {
            console.error(error)
            alert("Error al actualizar señal")
        } finally {
            setLoading(false)
        }
    }

    async function toggleLive() {
        // Toggle immediately locally for reactivity, then sync
        const newState = !isLive
        setIsLive(newState)
        await updateStreamSettings(newState, title, url)
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Status Panel */}
            <div className={cn(
                "border-4 p-8 flex flex-col items-center justify-center gap-6 transition-all duration-500",
                isLive ? "border-red-500 bg-red-950/20" : "border-zinc-800 bg-zinc-950"
            )}>
                <div className={cn(
                    "text-6xl font-black font-mono tracking-tighter uppercase transition-colors duration-500",
                    isLive ? "text-red-500 animate-pulse" : "text-zinc-600"
                )}>
                    {isLive ? 'ON AIR' : 'OFF AIR'}
                </div>

                <Button
                    size="lg"
                    onClick={toggleLive}
                    className={cn(
                        "h-24 w-24 rounded-full border-4 font-bold text-xl uppercase transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] active:scale-95 active:shadow-none",
                        isLive
                            ? "bg-red-600 border-red-400 text-white hover:bg-red-700 shadow-red-900/50"
                            : "bg-zinc-800 border-zinc-600 text-zinc-400 hover:bg-zinc-700"
                    )}
                >
                    <Power className="h-10 w-10" />
                </Button>

                <p className="font-mono text-zinc-500 uppercase text-sm">
                    {isLive ? 'Transmitiendo en vivo a toda la red' : 'Señal cortada. Sistema en espera.'}
                </p>
            </div>

            {/* Configuration Panel */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 space-y-6">
                <div className="flex items-center gap-2 text-white border-b border-zinc-700 pb-4 mb-4">
                    <Tv className="h-5 w-5" />
                    <h3 className="font-bold font-mono uppercase">Configuración de Señal</h3>
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-zinc-500 font-mono">Título de la Transmisión</label>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="INFORME DE SITUACIÓN #001"
                        className="bg-black border-zinc-700 text-white font-mono"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-zinc-500 font-mono">URL de Origen (HLS/Youtube)</label>
                    <Input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://stream.mux.com/..."
                        className="bg-black border-zinc-700 text-white font-mono"
                    />
                </div>

                <div className="pt-4 flex justify-end">
                    <Button
                        onClick={handleSave}
                        disabled={loading}
                        className="bg-white text-black hover:bg-zinc-200 uppercase font-bold font-mono rounded-none border-2 border-transparent hover:border-zinc-500"
                    >
                        {loading ? 'Guardando...' : 'Guardar Configuración'}
                    </Button>
                </div>
            </div>
        </div>
    )
}
