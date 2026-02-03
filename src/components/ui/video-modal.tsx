'use client'

import React, { useState, useRef, useEffect } from 'react'
import { X, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'

interface VideoModalProps {
    isOpen: boolean
    onClose: () => void
    title: string
    src: string
}

export function VideoModal({ isOpen, onClose, title, src }: VideoModalProps) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [isPlaying, setIsPlaying] = useState(true)
    const [progress, setProgress] = useState(0)
    const [volume, setVolume] = useState(1)
    const [isMuted, setIsMuted] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [showControls, setShowControls] = useState(true)
    const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    // Reset states when src changes or modal opens
    useEffect(() => {
        if (isOpen) {
            setIsPlaying(true)
            setProgress(0)
            setShowControls(true)
        }
    }, [isOpen, src])

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return

            switch (e.key) {
                case ' ':
                case 'k':
                    e.preventDefault()
                    togglePlay()
                    break
                case 'Escape':
                    onClose()
                    break
                case 'f':
                    toggleFullscreen()
                    break
                case 'm':
                    toggleMute()
                    break
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen, isPlaying, isMuted])

    if (!isOpen) return null

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause()
            } else {
                videoRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const progressValue = (videoRef.current.currentTime / videoRef.current.duration) * 100
            setProgress(progressValue || 0)
        }
    }

    const handleSeek = (value: number[]) => {
        if (videoRef.current && Number.isFinite(videoRef.current.duration)) {
            const time = (value[0] / 100) * videoRef.current.duration
            videoRef.current.currentTime = time
            setProgress(value[0])
        }
    }

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted
            setIsMuted(!isMuted)
        }
    }

    const handleVolumeChange = (value: number[]) => {
        if (videoRef.current) {
            const newVolume = value[0]
            videoRef.current.volume = newVolume
            setVolume(newVolume)
            setIsMuted(newVolume === 0)
        }
    }

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            videoRef.current?.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }

    const handleMouseMove = () => {
        setShowControls(true)
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current)
        }
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) {
                setShowControls(false)
            }
        }, 2500)
    }

    const formatTime = (seconds: number) => {
        if (!seconds || !Number.isFinite(seconds)) return "00:00"
        const mins = Math.floor(seconds / 60)
        const secs = Math.floor(seconds % 60)
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
            <div
                className="relative w-full max-w-6xl aspect-video bg-black shadow-2xl overflow-hidden group border border-white/5 mx-4"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => isPlaying && setShowControls(false)}
            >
                {/* Header Overlay */}
                <div className={`absolute top-0 left-0 right-0 z-20 p-6 bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
                    <h2 className="text-xl font-bold text-white drop-shadow-md">{title}</h2>
                </div>

                <div className={`absolute top-4 right-4 z-30 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
                    <Button
                        size="icon"
                        variant="ghost"
                        className="rounded-full bg-black/50 hover:bg-white/20 text-white backdrop-blur-sm"
                        onClick={onClose}
                    >
                        <X className="h-6 w-6" />
                    </Button>
                </div>

                <video
                    ref={videoRef}
                    className="w-full h-full object-contain cursor-pointer"
                    src={src}
                    autoPlay
                    onClick={togglePlay}
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={() => setIsPlaying(false)}
                />

                {/* Center Play Button Animation */}
                {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/10">
                        <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm">
                            <Play className="h-8 w-8 text-white fill-current ml-1" />
                        </div>
                    </div>
                )}

                {/* Controls Overlay */}
                <div className={`absolute bottom-0 left-0 right-0 z-20 px-6 py-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
                    {/* Progress Bar */}
                    <div className="mb-4 flex items-center gap-2 group/slider">
                        <Slider
                            value={[progress]}
                            max={100}
                            step={0.1}
                            onValueChange={handleSeek}
                            className="cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" onClick={togglePlay} className="text-white hover:bg-white/10">
                                {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
                            </Button>

                            <div className="group flex items-center gap-2">
                                <Button variant="ghost" size="icon" onClick={toggleMute} className="text-white hover:bg-white/10">
                                    {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                                </Button>
                                <div className="w-0 overflow-hidden group-hover:w-24 transition-all duration-300">
                                    <Slider
                                        value={[isMuted ? 0 : volume]}
                                        max={1}
                                        step={0.1}
                                        onValueChange={handleVolumeChange}
                                        className="w-20"
                                    />
                                </div>
                            </div>

                            <span className="text-sm font-medium text-white/90">
                                {videoRef.current ? formatTime(videoRef.current.currentTime) : "00:00"} / {videoRef.current ? formatTime(videoRef.current.duration) : "00:00"}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="button" className="text-white font-semibold hover:bg-white/10 px-3">
                                HD
                            </Button>
                            <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="text-white hover:bg-white/10">
                                {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
