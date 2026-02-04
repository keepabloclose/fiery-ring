'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { postComment } from '@/actions/video-actions'
import { sendGift } from '@/actions/gift-actions'
import { User, ThumbsUp, Gift as GiftIcon, X, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Comment {
    id: string
    text: string
    createdAt: Date
    user: {
        name: string | null
        image: string | null
        rank?: string
    } | null
}

interface Gift {
    id: string
    name: string
    cost: number
    icon?: string | null
}

interface Wallet {
    balance: number
}

export function CommentsSection({ videoId, initialComments, wallet, gifts }: { videoId: string, initialComments: Comment[], wallet?: Wallet | null, gifts?: Gift[] }) {
    const [commentText, setCommentText] = useState('')
    const [isPosting, setIsPosting] = useState(false)
    const [showGifts, setShowGifts] = useState(false)
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!commentText.trim()) return

        setIsPosting(true)
        await postComment(videoId, commentText)
        setCommentText('')
        setIsPosting(false)
    }

    async function handleGift(giftId: string) {
        if (!wallet) {
            // Not logged in or no wallet
            return
        }
        if (wallet.balance < (gifts?.find(g => g.id === giftId)?.cost || 0)) {
            router.push('/recharge')
            return
        }

        try {
            await sendGift(giftId, videoId)
            setShowGifts(false)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="space-y-6 max-w-3xl">
            {/* Input Area */}
            <div className="bg-zinc-900 border-2 border-zinc-700 p-4">
                {!showGifts ? (
                    <form onSubmit={handleSubmit} className="flex gap-4 items-start">
                        <div className="h-10 w-10 bg-zinc-800 flex items-center justify-center flex-shrink-0 border-2 border-white">
                            <User className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 space-y-2">
                            <textarea
                                className="w-full bg-black border-2 border-zinc-700 p-2 text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary transition-colors font-mono min-h-[80px]"
                                placeholder="TRANSMITE TU MENSAJE..."
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                            />
                            <div className="flex justify-between items-center bg-black p-1 border-2 border-zinc-800">
                                <div className="flex items-center gap-2 px-2">
                                    {wallet && (
                                        <div className="text-xs font-mono text-yellow-500 flex items-center gap-1">
                                            SALDO: <span className="font-bold">{wallet.balance}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10 rounded-none font-mono uppercase gap-1"
                                        onClick={() => setShowGifts(true)}
                                    >
                                        <GiftIcon className="h-4 w-4" /> REGALAR
                                    </Button>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={!commentText.trim() || isPosting}
                                        className="rounded-none border-l-2 border-zinc-800 bg-white text-black hover:bg-zinc-200 font-mono uppercase font-bold px-6"
                                    >
                                        Transmitir
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-white font-mono uppercase border-b border-zinc-700 pb-2">
                            <span className="font-bold flex items-center gap-2">
                                <GiftIcon className="h-4 w-4 text-yellow-500" />
                                Enviar Suministros
                            </span>
                            <Button variant="ghost" size="sm" onClick={() => setShowGifts(false)} className="h-6 w-6 p-0 hover:text-red-500">
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        {wallet ? (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                {gifts?.map((gift) => {
                                    const canAfford = wallet.balance >= gift.cost
                                    return (
                                        <button
                                            key={gift.id}
                                            onClick={() => handleGift(gift.id)}
                                            disabled={!canAfford}
                                            className={`p-2 border-2 text-center transition-all flex flex-col items-center gap-1 ${canAfford
                                                ? 'border-zinc-700 hover:border-yellow-500 bg-black hover:bg-yellow-500/10 cursor-pointer'
                                                : 'border-zinc-800 bg-zinc-900 opacity-50 cursor-not-allowed'
                                                }`}
                                        >
                                            <div className="text-2xl">{gift.icon}</div>
                                            <div className="text-xs font-bold text-white uppercase">{gift.name}</div>
                                            <div className={`text-[10px] font-mono ${canAfford ? 'text-yellow-500' : 'text-red-500'}`}>
                                                {gift.cost} MUN
                                            </div>
                                        </button>
                                    )
                                })}
                                <Link href="/recharge" className="col-span-2 md:col-span-1 p-2 border-2 border-dashed border-zinc-700 hover:border-primary flex flex-col items-center justify-center gap-1 text-zinc-500 hover:text-primary transition-colors">
                                    <span className="text-xs font-bold font-mono uppercase">+ Recargar</span>
                                </Link>
                            </div>
                        ) : (
                            <div className="text-center py-4 text-sm text-zinc-400 font-mono">
                                <Link href="/login" className="text-primary hover:underline">Inicia sesión</Link> para enviar regalos.
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* List */}
            <div className="space-y-6">
                {initialComments.map((comment) => (
                    <div key={comment.id} className="flex gap-4 group">
                        <div className="h-10 w-10 bg-zinc-900 border-2 border-zinc-700 group-hover:border-white flex items-center justify-center flex-shrink-0 text-white font-bold text-sm font-mono transition-colors">
                            {comment.user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-white uppercase font-mono tracking-wider">{comment.user?.name || 'Usuario'}</span>
                                <span className="text-[10px] bg-primary/20 text-primary border border-primary px-1 font-mono uppercase">
                                    {comment.user?.rank || 'NOVATO'}
                                </span>
                                <span className="text-xs text-zinc-500 font-mono">hace un momento</span>
                            </div>
                            <p className="text-sm text-white/90 font-mono leading-relaxed">{comment.text}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-zinc-400 hover:text-white rounded-none">
                                    <ThumbsUp className="h-3 w-3" />
                                </Button>
                                <span className="text-xs text-zinc-500 font-mono uppercase cursor-pointer hover:text-white">Responder</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
