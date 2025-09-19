import { Button } from "@/components/ui/button"
import { ArrowRight, Wrench, Shield, Clock } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance motorcycle-text-shadow">
                <span className="text-primary">Repuestos</span> de <span className="text-secondary">Motocicleta</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                Encuentra las mejores piezas para tu moto con garantía de calidad y soporte especializado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="motorcycle-hover">
                Ver Catálogo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="motorcycle-hover bg-transparent">
                Contactar Soporte
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Wrench className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Calidad Premium</h3>
                  <p className="text-sm text-muted-foreground">Repuestos originales</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                  <Shield className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold">Garantía Total</h3>
                  <p className="text-sm text-muted-foreground">Productos garantizados</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Entrega Rápida</h3>
                  <p className="text-sm text-muted-foreground">Envío inmediato</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
              <img
                src="/motorcycle-parts-and-tools-with-red-and-blue-theme.jpg"
                alt="Repuestos de motocicleta"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
              +1000 Productos
            </div>
            <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold">
              Soporte 24/7
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
