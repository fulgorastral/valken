import { Zap, Shield, Feather, Settings } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "Velocidad extrema",
      description: "Transiciones T1 y T2 en menos de 15 segundos. Entra corriendo, sal pedaleando.",
    },
    {
      icon: Feather,
      title: "Ultraligero",
      description: "Solo 89 gramos por par. La fibra de carbono 3K mantiene el peso al mínimo sin sacrificar rigidez.",
    },
    {
      icon: Shield,
      title: "Durabilidad extrema",
      description: "Resistente a impactos, agua y temperaturas extremas. Garantía de 5 años en todos los componentes.",
    },
    {
      icon: Settings,
      title: "Ajuste universal",
      description: "Compatible con el 95% de pedales del mercado. Adaptadores incluidos para SPD, Look, y Speedplay.",
    },
  ]

  return (
    <section id="tecnologia" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm text-orange-500 font-medium tracking-wider uppercase">Tecnología</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            Ingeniería de{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              alto rendimiento
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada detalle está diseñado para maximizar tu rendimiento. Sin compromisos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-background p-6 rounded-2xl border border-border hover:border-orange-500/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
