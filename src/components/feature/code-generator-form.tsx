'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { generateCode } from '@/actions/admin-actions'
import { Loader2, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function CodeGeneratorForm() {
    const [code, setCode] = useState('')
    const [uses, setUses] = useState(10)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleGenerate() {
        if (!code) return
        setLoading(true)
        await generateCode(code, Number(uses))
        setLoading(false)
        setCode('')
        router.refresh()
    }

    return (
        <div className="flex gap-2 items-end">
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase font-mono">Código</label>
                <Input
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="EJ: COMANDO-X"
                    className="bg-zinc-800 border-zinc-700 text-white font-mono uppercase w-48"
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase font-mono">Usos Máx</label>
                <Input
                    type="number"
                    value={uses}
                    onChange={(e) => setUses(Number(e.target.value))}
                    className="bg-zinc-800 border-zinc-700 text-white font-mono w-24"
                />
            </div>
            <Button
                onClick={handleGenerate}
                className="bg-primary hover:bg-red-700 text-white font-mono"
            >
                {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </Button>
        </div>
    )
}
