
import { getSystemSettings } from "@/actions/settings-actions"
import { StreamControlPanel } from "@/components/feature/stream-control-panel"

export const dynamic = 'force-dynamic'

export default async function StreamPage() {
    const settings = await getSystemSettings()

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight uppercase font-mono">Sala de Control</h1>
                <p className="text-zinc-400 mt-2 font-mono">Gestión de la señal de transmisión en vivo.</p>
            </div>

            <StreamControlPanel settings={settings} />
        </div>
    )
}
