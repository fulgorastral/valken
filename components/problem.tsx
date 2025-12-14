import { Clock, AlertTriangle, TrendingDown } from "lucide-react"

export function Problem() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            El problema de las{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              transiciones
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            En triatlón, cada segundo marca la diferencia. Las transiciones T1 y T2 son momentos críticos donde muchos
            atletas pierden tiempo valioso.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-background p-8 rounded-2xl border border-border hover:border-orange-500/50 transition-colors group">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Tiempo perdido</h3>
            <p className="text-muted-foreground">
              El cambio de zapatillas puede costar entre 30-60 segundos en cada transición. Tiempo que se traduce en
              posiciones perdidas.
            </p>
          </div>

          <div className="bg-background p-8 rounded-2xl border border-border hover:border-orange-500/50 transition-colors group">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-7 h-7 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Errores bajo presión</h3>
            <p className="text-muted-foreground">
              Con el corazón a 170 bpm, atarse las zapatillas correctamente es un desafío. Los errores son frecuentes y
              costosos.
            </p>
          </div>

          <div className="bg-background p-8 rounded-2xl border border-border hover:border-orange-500/50 transition-colors group">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingDown className="w-7 h-7 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Fatiga acumulada</h3>
            <p className="text-muted-foreground">
              Cada segundo extra en transición suma fatiga mental y física. Tu ritmo de carrera se ve afectado desde el
              inicio.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
