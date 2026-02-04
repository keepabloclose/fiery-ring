'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateProfile } from '@/actions/profile-actions'
import { Loader2, Save, User } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ProfileEditForm({ user }: { user: any }) {
    const [name, setName] = useState(user.name || '')
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        const formData = new FormData()
        formData.append('name', name)

        await updateProfile(formData)
        setLoading(false)
        router.refresh()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase font-mono flex items-center gap-2">
                    <User className="h-4 w-4" /> Nombre de Clave
                </label>
                <div className="flex gap-2">
                    <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-zinc-900 border-zinc-700 text-white font-mono uppercase rounded-none focus:ring-primary"
                        minLength={3}
                    />
                    <Button
                        type="submit"
                        disabled={loading || name === user.name}
                        className="bg-white text-black hover:bg-zinc-200 font-mono rounded-none font-bold uppercase"
                    >
                        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4" />}
                    </Button>
                </div>
                <p className="text-[10px] text-zinc-600 font-mono uppercase">
                    Este nombre será visible en tus comentarios y donaciones.
                </p>
            </div>
        </form>
    )
}
