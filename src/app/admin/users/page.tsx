import { getAdminUsers, getInvitationCodes, generateCode } from '@/actions/admin-actions'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Ticket, ShieldAlert } from 'lucide-react'
import { CodeGeneratorForm } from '@/components/feature/code-generator-form' // Componente cliente que crearemos o inline si es simple

export default async function AdminUsersPage() {
    const users = await getAdminUsers()
    const codes = await getInvitationCodes()

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-black text-white uppercase tracking-tighter font-mono">
                    Gestión de Afiliados
                </h1>
                <p className="text-zinc-400 font-mono">Control de reclutamiento y jerarquía.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Codes Section */}
                <Card className="bg-zinc-900 border-zinc-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-white uppercase font-mono flex items-center gap-2">
                            <Ticket className="h-5 w-5 text-primary" /> Códigos Activos
                        </CardTitle>
                        <CodeGeneratorForm />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {codes.map((code) => (
                                <div key={code.id} className="flex items-center justify-between p-3 bg-black/50 border border-zinc-800">
                                    <div>
                                        <p className="text-white font-bold font-mono tracking-widest">{code.code}</p>
                                        <p className="text-xs text-zinc-500 uppercase">
                                            Usos: {code.usedCount} / {code.maxUses}
                                        </p>
                                    </div>
                                    <Badge variant={code.active ? 'default' : 'destructive'} className="font-mono">
                                        {code.active ? 'ACTIVO' : 'INACTIVO'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Create Code logic would go here, maybe a simple form later */}
            </div>

            {/* Users List */}
            <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                    <CardTitle className="text-white uppercase font-mono flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" /> Expedientes de Tropa
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative overflow-x-auto">
                        <table className="w-full text-sm text-left text-zinc-400 font-mono">
                            <thead className="text-xs text-zinc-500 uppercase bg-black/50">
                                <tr>
                                    <th className="px-4 py-3">Nombre / Email</th>
                                    <th className="px-4 py-3">Rango</th>
                                    <th className="px-4 py-3">Afiliado Con</th>
                                    <th className="px-4 py-3">Fecha</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b border-zinc-800 hover:bg-zinc-800/50">
                                        <td className="px-4 py-3 font-medium text-white">
                                            {user.name}
                                            <br />
                                            <span className="text-xs text-zinc-500">{user.email}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                                                {user.rank}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 text-primary font-bold">
                                            {user.affiliationCode || 'N/A'}
                                        </td>
                                        <td className="px-4 py-3">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
