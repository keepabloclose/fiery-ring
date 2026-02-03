'use server'

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// --- READING ACTIONS ---

export async function getTrendingVideos() {
    try {
        return await db.video.findMany({
            where: {
                published: true,
                description: { not: { contains: '#Familia' } } // Exclude shorts hack
            },
            take: 10,
            orderBy: { createdAt: 'desc' },
            include: { user: true }
        })
    } catch (error) {
        console.error("Error fetching trending videos:", error)
        return []
    }
}

export async function getShorts() {
    try {
        return await db.video.findMany({
            where: {
                description: { contains: '#Familia' } // Identify shorts by description hack for now
            },
            take: 20,
            orderBy: { createdAt: 'desc' },
            include: { user: true }
        })
    } catch (error) {
        console.error("Error fetching shorts:", error)
        return []
    }
}

export async function getVideoById(id: string) {
    if (!id) return null
    try {
        const video = await db.video.findUnique({
            where: { id },
            include: { user: true }
        })
        return video
    } catch (error) {
        console.error("Error fetching video:", error)
        return null
    }
}

export async function getRelatedVideos(currentId: string) {
    try {
        return await db.video.findMany({
            where: {
                published: true,
                id: { not: currentId },
                description: { not: { contains: '#Familia' } }
            },
            take: 10,
            orderBy: { views: 'desc' }, // Mock recommendation logic
            include: { user: true }
        })
    } catch (error) {
        return []
    }
}

// --- COMMENTS ACTIONS ---

export async function getComments(videoId: string) {
    try {
        return await db.comment.findMany({
            where: { videoId },
            include: { user: true },
            orderBy: { createdAt: 'desc' }
        })
    } catch (error) {
        return []
    }
}

export async function postComment(videoId: string, text: string) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Debes iniciar sesión" }

    try {
        await db.comment.create({
            data: {
                text,
                videoId,
                userId: session.user.id
            }
        })
        revalidatePath(`/watch/${videoId}`)
        return { success: true }
    } catch (error) {
        return { error: "Error al publicar comentario" }
    }
}


// --- ADMIN ACTIONS ---

export async function getAllVideos() {
    const session = await auth()
    if (session?.user?.role !== 'ADMIN') return []

    try {
        return await db.video.findMany({
            orderBy: { createdAt: 'desc' }
        })
    } catch (error) {
        console.error("Error fetching all videos:", error)
        return []
    }
}

export async function createVideo(formData: FormData) {
    const session = await auth()
    if (session?.user?.role !== 'ADMIN') return { error: "No autorizado" }

    const title = formData.get('title') as string
    const url = formData.get('url') as string
    const thumbnail = formData.get('thumbnail') as string
    const description = formData.get('description') as string
    const category = formData.get('category') as string

    // Simple hack to distinguish shorts by category or description for now
    const finalDescription = category === 'SHORTS' ? `${description} #Familia` : description

    try {
        await db.video.create({
            data: {
                title,
                url,
                thumbnail,
                description: finalDescription,
                published: true,
                userId: session.user.id!
            }
        })
        revalidatePath('/')
        revalidatePath('/shorts')
        revalidatePath('/admin/videos')
        return { success: true }
    } catch (error) {
        console.error("Error creating video:", error)
        return { error: "Error al crear video" }
    }
}

export async function deleteVideo(id: string) {
    const session = await auth()
    if (session?.user?.role !== 'ADMIN') return { error: "No autorizado" }

    try {
        await db.video.delete({
            where: { id }
        })
        revalidatePath('/')
        revalidatePath('/shorts')
        revalidatePath('/admin/videos')
        return { success: true }
    } catch (error) {
        return { error: "Error al borrar video" }
    }
}
