import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Carlos Gómez",
      title: "Ironman Finisher",
      image: "/male-triathlete-portrait-professional-headshot.jpg",
      quote: "Recorté 1:30 minutos en mis transiciones. En Kona, eso significó 15 posiciones ganadas.",
      rating: 5,
    },
    {
      name: "María Fernández",
      title: "Campeona Nacional Sprint",
      image: "/female-triathlete-portrait-professional-headshot.jpg",
      quote: "La instalación es ridículamente fácil. Ahora no puedo competir sin él. Es parte de mi equipo.",
      rating: 5,
    },
    {
      name: "Javier Ruiz",
      title: "Coach Elite Triatlón",
      image: "/male-coach-portrait-professional-headshot-athletic.jpg",
      quote: "Lo recomiendo a todos mis atletas. La relación calidad-precio es imbatible para el tiempo que ahorras.",
      rating: 5,
    },
  ]

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm text-orange-500 font-medium tracking-wider uppercase">Testimonios</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            Lo que dicen los{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">atletas</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-2xl border border-border relative group hover:border-orange-500/50 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-orange-500/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-orange-500/50"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                ))}
              </div>

              <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
