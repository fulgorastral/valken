import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Zap, Shield, Feather, Settings, Wind, Layers, Cpu } from "lucide-react"

export const metadata = {
    title: "Tecnología Valken Evolution | Revolución en Triatlón",
    description: "Descubre la ingeniería detrás de Valken Evolution Carbon. Fibra de carbono aeroespacial, diseño aerodinámico y mecanismo de liberación rápida.",
}

export default function TechnologyPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-16 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-background to-pink-500/10" />
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <span className="text-sm font-semibold tracking-widest text-orange-500 uppercase mb-4 block">
                        Ingeniería de Precisión
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Tecnología que <br />
                        <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                            redefine el tiempo
                        </span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Hemos deconstruido el pedal tradicional y lo hemos reconstruido con un solo objetivo: eliminar las ineficiencias de la transición.
                    </p>
                </div>
            </section>

            {/* Main Features Detail */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto space-y-24">

                    {/* Feature 1: Carbon */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1 relative h-[400px] w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-[url('/carbon-fiber-texture.jpg')] opacity-20 bg-cover" />
                            <Feather className="w-32 h-32 text-gray-700/50" />
                            <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                                <span className="text-xs font-mono text-white">FIBRA DE CARBONO 3K</span>
                            </div>
                        </div>
                        <div className="order-1 md:order-2">
                            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6">
                                <Feather className="w-6 h-6 text-orange-500" />
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Ligereza Aeroespacial</h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                Construido íntegramente en fibra de carbono 3K de grado aeroespacial. Este material no solo reduce el peso a unos increíbles 89g por par, sino que ofrece una rigidez estructural superior para una transferencia de potencia inmediata.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                    <span>Matriz de carbono reforzada</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                    <span>Relación rigidez-peso optimizada</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                    <span>Resistencia a la fatiga testada en laboratorio</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Feature 2: Aerodynamics */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-6">
                                <Wind className="w-6 h-6 text-pink-500" />
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Aerodinámica Invisible</h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                Cada curva del sistema Valken ha sido esculpida en túnel de viento virtual (CFD). El perfil ultrabajo de 12mm reduce el área frontal, minimizando la resistencia al aire y ahorrando vatios valiosos en cada pedalada.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                    <span>Perfil laminar de bajo coeficiente</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                    <span>Turbulencia reducida tras el pedal</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative h-[400px] w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-grid-white/5" />
                            <Wind className="w-32 h-32 text-gray-700/50" />
                            <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                                <span className="text-xs font-mono text-white">CFD TESTED</span>
                            </div>
                        </div>
                    </div>

                    {/* Feature 3: Mechanism */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1 relative h-[400px] w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 flex items-center justify-center overflow-hidden">
                            <Cpu className="w-32 h-32 text-gray-700/50" />
                            <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                                <span className="text-xs font-mono text-white">MECANISMO PATENTADO</span>
                            </div>
                        </div>
                        <div className="order-1 md:order-2">
                            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6">
                                <Settings className="w-6 h-6 text-orange-500" />
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Mecanismo Zero-Play</h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                Nuestro sistema de anclaje patentado elimina cualquier holgura. La conexión es sólida como una roca, pero se libera instantáneamente con un movimiento natural del tobillo cuando llegas a la T2.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                    <span>Rodamientos cerámicos sellados</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                    <span>Tensión de liberación ajustable</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </section>

            {/* How it works */}
            <section className="py-24 bg-card border-y border-border">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-16">Cómo funciona la magia</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: "01", title: "Corre", desc: "Corre descalzo o con zapatillas de running hasta la línea de monte." },
                            { step: "02", title: "Click", desc: "Salta sobre la bici. El sistema magnético guía tu pie a la posición perfecta instantáneamente." },
                            { step: "03", title: "Vuela", desc: "La conexión mecánica se bloquea. Estás listo para pedalear a máxima potencia." }
                        ].map((item, i) => (
                            <div key={i} className="relative p-6 rounded-2xl bg-background border border-border group hover:border-orange-500/50 transition-colors">
                                <div className="text-6xl font-black text-muted/20 mb-4 group-hover:text-orange-500/10 transition-colors">{item.step}</div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
