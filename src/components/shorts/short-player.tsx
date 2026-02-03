'use client'

import React, { useState } from 'react'
import { Heart, MessageCircle, Share2, Volume2, VolumeX, MoreVertical, X, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Comment {
    id: number
    user: string
    text: string
}

const MOCK_COMMENTS: Comment[] = [
    { id: 1, user: 'anonymus_user', text: 'Esto es lo que no quieren que veamos.' },
    { id: 2, user: 'libertad_ya', text: 'Increíble reporte.' },
    { id: 3, user: 'ciudadano_x', text: 'Compartido en todos mis grupos.' },
]

export function ShortPlayer({
    id,
    src,
    user,
    description,
    likes,
    comments
}: {
    id: number
    src: string
    user: string
    description: string
    likes: string
    comments: string
}) {
    const [isPlaying, setIsPlaying] = useState(true)
    const [isMuted, setIsMuted] = useState(true)
    const [showComments, setShowComments] = useState(false)
    const [commentList, setCommentList] = useState(MOCK_COMMENTS)
    const [newComment, setNewComment] = useState('')

    const togglePlay = () => {
        const video = document.getElementById(`video-${id}`) as HTMLVideoElement
        if (video) {
            if (isPlaying) video.pause()
            else video.play()
            setIsPlaying(!isPlaying)
        }
    }

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation()
        setIsMuted(!isMuted)
    }

    const handleSendComment = () => {
        if (!newComment.trim()) return
        setCommentList([...commentList, { id: Date.now(), user: 'tu_usuario', text: newComment }])
        setNewComment('')
    }

    return (
        <div className="relative h-[calc(100vh-64px)] w-full max-w-md mx-auto bg-black my-4 rounded-xl overflow-hidden snap-center shadow-2xl border border-white/10">
            {/* Video */}
            <div className="absolute inset-0 bg-gray-900" onClick={togglePlay}>
                <video
                    id={`video-${id}`}
                    src={src}
                    className="h-full w-full object-cover"
                    loop
                    muted={isMuted}
                    autoPlay
                    playsInline
                />
            </div>

            {/* Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />

            {/* Right Side Actions */}
            <div className="absolute bottom-20 right-4 flex flex-col gap-6 items-center pointer-events-auto">
                <div className="flex flex-col items-center gap-1">
                    <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm">
                        <Heart className="h-6 w-6" />
                    </Button>
                    <span className="text-xs font-medium text-white shadow-black drop-shadow-md">{likes}</span>
                </div>

                <div className="flex flex-col items-center gap-1">
                    <Button
                        size="icon"
                        variant="ghost"
                        className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                        onClick={() => setShowComments(true)}
                    >
                        <MessageCircle className="h-6 w-6" />
                    </Button>
                    <span className="text-xs font-medium text-white shadow-black drop-shadow-md">{comments}</span>
                </div>

                <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm">
                    <Share2 className="h-6 w-6" />
                </Button>

                <Button
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm mt-4"
                    onClick={toggleMute}
                >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-6 left-4 right-16 pointer-events-auto">
                <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-orange-500 border border-white" />
                    <span className="font-bold text-white shadow-black drop-shadow-md">@{user}</span>
                    <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent border-white text-white hover:bg-white hover:text-black">
                        Seguir
                    </Button>
                </div>
                <p className="text-sm text-gray-200 line-clamp-2 drop-shadow-md">{description}</p>
            </div>

            {/* Comments Drawer (Simulated) */}
            {showComments && (
                <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[#121212] rounded-t-xl z-20 flex flex-col transition-transform duration-300 animate-in slide-in-from-bottom pointer-events-auto border-t border-white/10">
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                        <span className="font-bold text-white">Comentarios</span>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-white" onClick={() => setShowComments(false)}>
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {commentList.map((comment) => (
                            <div key={comment.id} className="flex gap-3">
                                <div className="h-8 w-8 rounded-full bg-gray-700 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400">@{comment.user}</span>
                                    <p className="text-sm text-gray-200 leading-tight mt-0.5">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-3 border-t border-white/10 flex gap-2">
                        <input
                            type="text"
                            placeholder="Añade un comentario..."
                            className="flex-1 bg-secondary rounded-full px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                        />
                        <Button size="icon" variant="ghost" className="text-primary" onClick={handleSendComment}>
                            <Send className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
