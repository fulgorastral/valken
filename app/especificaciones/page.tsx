import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Scale, Ruler, Zap, Shield, CheckCircle, Smartphone } from "lucide-react"

export const metadata = {
    title: "Especificaciones Técnicas | Valken Evolution",
    description: "Detalles técnicos completos: peso 89g, material carbono 3K, dimensiones y compatibilidad de Valken Evolution Carbon.",
}

export default function SpecsPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />

            {/* Hero */}
            <section className="pt-32 pb-12 px-4 text-center bg-card border-b border-border">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Especificaciones <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">Técnicas</span>
                </h1>
                <p className="text-muted-foreground max-w-xl mx-auto">
                    Cada gramo cuenta. Cada milímetro importa. Conoce los números que hacen de Valken el sistema más avanzado del mercado.
                </p>
            </section>

            <div className="max-w-7xl mx-auto px-4 py-16">

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {[
                        { icon: Scale, label: "Peso Total", value: "89g", sub: "el par más ligero" },
                        { icon: Shield, label: "Material", value: "Carbono 3K", sub: "ultra rígido" },
                        { icon: Zap, label: "Transición", value: "<15s", sub: "tiempo ahorrado" },
                        { icon: Ruler, label: "Perfil", value: "12mm", sub: "stack height" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-card p-6 rounded-2xl border border-border flex flex-col items-center justify-center text-center">
                            <stat.icon className="w-8 h-8 text-orange-500 mb-3" />
                            <div className="text-3xl font-bold mb-1">{stat.value}</div>
                            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</div>
                            <div className="text-xs text-muted-foreground/50">{stat.sub}</div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Main Specs Table */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Ruler className="w-6 h-6 text-orange-500" />
                            Ficha Técnica Detallada
                        </h2>
                        <div className="bg-card rounded-2xl border border-border overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <tbody>
                                    <tr className="border-b border-border">
                                        <td className="p-4 font-medium text-muted-foreground w-1/3">Modelo</td>
                                        <td className="p-4 font-semibold">Valken Evolution Carbon</td>
                                    </tr>
                                    <tr className="border-b border-border bg-muted/20">
                                        <td className="p-4 font-medium text-muted-foreground">Material del cuerpo</td>
                                        <td className="p-4">Fibra de Carbono 3K inyectada</td>
                                    </tr>
                                    <tr className="border-b border-border">
                                        <td className="p-4 font-medium text-muted-foreground">Eje</td>
                                        <td className="p-4">Titanio Grado 5 (DLC coated)</td>
                                    </tr>
                                    <tr className="border-b border-border bg-muted/20">
                                        <td className="p-4 font-medium text-muted-foreground">Rodamientos</td>
                                        <td className="p-4">3x Cerámicos sellados por pedal</td>
                                    </tr>
                                    <tr className="border-b border-border">
                                        <td className="p-4 font-medium text-muted-foreground">Altura de pila (Stack)</td>
                                        <td className="p-4">12 mm</td>
                                    </tr>
                                    <tr className="border-b border-border bg-muted/20">
                                        <td className="p-4 font-medium text-muted-foreground">Factor Q</td>
                                        <td className="p-4">53 mm</td>
                                    </tr>
                                    <tr className="border-b border-border">
                                        <td className="p-4 font-medium text-muted-foreground">Ángulo de liberación</td>
                                        <td className="p-4">Ajustable (0° - 15°)</td>
                                    </tr>
                                    <tr className="border-b border-border bg-muted/20">
                                        <td className="p-4 font-medium text-muted-foreground">Límite de peso</td>
                                        <td className="p-4">110 kg (ciclista)</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 font-medium text-muted-foreground">Resistencia al agua</td>
                                        <td className="p-4">IP67</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Compatibility & Box Contents */}
                    <div className="space-y-8">

                        {/* Compatibility */}
                        <div className="bg-card p-6 rounded-2xl border border-border">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                Compatibilidad
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Diseñado para funcionar con las zapatillas de ciclismo estándar de 3 agujeros.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex justify-between items-center border-b border-border pb-2">
                                    <span>Shimano SPD-SL</span>
                                    <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">Nativo</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-border pb-2">
                                    <span>Look KEO</span>
                                    <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">Nativo</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-border pb-2">
                                    <span>Time</span>
                                    <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full">Nativo</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <span>Speedplay</span>
                                    <span className="text-xs bg-orange-500/10 text-orange-500 px-2 py-1 rounded-full">Requiere adaptador 4-huecos</span>
                                </li>
                            </ul>
                        </div>

                        {/* In the box */}
                        <div className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 p-6 rounded-2xl border border-orange-500/20">
                            <h3 className="text-xl font-bold mb-4">¿Qué incluye la caja?</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                                    2x Pedales Valken Carbon
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                                    2x Calas Valken (0° flotabilidad)
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                                    Tornillería de titanio
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                                    Manual de usuario
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                                    Tarjeta de garantía (5 años)
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    )
}
