export function Specs() {
  const specs = [
    { label: "Peso", value: "89g", sublabel: "por par" },
    { label: "Material", value: "Carbono 3K", sublabel: "grado aeroespacial" },
    { label: "Resistencia", value: "1200N", sublabel: "carga máxima" },
    { label: "Compatibilidad", value: "95%", sublabel: "de pedales" },
    { label: "Instalación", value: "30s", sublabel: "sin herramientas" },
    { label: "Garantía", value: "5 años", sublabel: "cobertura total" },
  ]

  return (
    <section id="specs" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-background to-pink-500/5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm text-orange-500 font-medium tracking-wider uppercase">Especificaciones</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            Los números que{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">importan</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {specs.map((spec, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-2xl border border-border text-center hover:border-orange-500/50 transition-colors"
            >
              <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent mb-1">
                {spec.value}
              </p>
              <p className="text-sm font-medium text-foreground">{spec.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{spec.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Detailed specs */}
        <div className="mt-16 bg-card rounded-2xl border border-border overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 border-b md:border-b-0 md:border-r border-border">
              <h3 className="text-xl font-semibold mb-6">Dimensiones</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Largo</span>
                  <span className="font-medium">95mm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Ancho</span>
                  <span className="font-medium">75mm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Alto</span>
                  <span className="font-medium">12mm</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Peso unitario</span>
                  <span className="font-medium">44.5g</span>
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-xl font-semibold mb-6">Compatibilidad</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Shimano SPD</span>
                  <span className="font-medium text-green-500">✓ Compatible</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Look KEO</span>
                  <span className="font-medium text-green-500">✓ Compatible</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Speedplay</span>
                  <span className="font-medium text-green-500">✓ Con adaptador</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium text-green-500">✓ Compatible</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
