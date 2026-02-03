import { Navbar } from './navbar'

export function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <Navbar />
            <main className="pt-16">
                {children}
            </main>
        </div>
    )
}
