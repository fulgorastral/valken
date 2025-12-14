import { Check } from "lucide-react"

export function Product() {
  return (
    <section id="producto" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Product Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-square relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-3xl" />
              <img
                src="/carbon-fiber-bike-pedal-closeup-detail-texture-pro.jpg"
                alt="Detalle del sistema Valken Carbon"
                className="relative z-10 w-full h-full object-contain rounded-2xl"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-xl shadow-2xl">
              <p className="text-sm font-medium">100% Fibra de Carbono</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-sm text-orange-500 font-medium tracking-wider uppercase">La Solución</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6">
              Sistema{" "}
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Valken Carbon
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Un adaptador de fibra de carbono que se instala en tus pedales y te permite mantener las zapatillas de
              ciclismo fijadas. Entra, pedalea, sal. Sin ataduras.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Instalación en 30 segundos sin herramientas",
                "Compatible con sistemas SPD y Look",
                "Diseño aerodinámico probado en túnel de viento",
                "Materiales de grado aeroespacial",
                "Certificado para competición UCI",
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold">45s</span>
              </div>
              <div>
                <p className="font-semibold">Ahorro medio por transición</p>
                <p className="text-sm text-muted-foreground">Basado en pruebas con 200+ triatletas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
