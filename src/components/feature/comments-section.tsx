'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { postComment } from '@/actions/video-actions'
import { User, ThumbsUp } from 'lucide-react'

// Using strict type for initialComments to avoid 'any'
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

export function CommentsSection({ videoId, initialComments }: { videoId: string, initialComments: Comment[] }) {
    const [commentText, setCommentText] = useState('')
    const [isPosting, setIsPosting] = useState(false)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!commentText.trim()) return

        setIsPosting(true)
        await postComment(videoId, commentText)
        setCommentText('')
        setIsPosting(false)
        // Ideally we would optimistically update logic here, but for now relying on server revalidation
    }

    return (
        <div className="space-y-6 max-w-3xl">
            {/* Input */}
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
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/10 rounded-none border-2 border-transparent hover:border-white font-mono uppercase"
                            onClick={() => setCommentText('')}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            size="sm"
                            disabled={!commentText.trim() || isPosting}
                            className="rounded-none border-2 border-white bg-white text-black hover:bg-zinc-200 font-mono uppercase font-bold"
                        >
                            Transmitir
                        </Button>
                    </div>
                </div>
            </form>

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
