import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                MR
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">MotoRepuestos</h3>
                <p className="text-sm text-muted-foreground">Edward</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Tu tienda de confianza para repuestos de motocicleta. Calidad garantizada y soporte especializado.
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Enlaces Rápidos</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#catalogo" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Catálogo
              </a>
              <a href="#marcas" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Marcas
              </a>
              <a href="#ofertas" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Ofertas
              </a>
              <a href="#garantia" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Garantía
              </a>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Categorías</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#frenos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Frenos
              </a>
              <a href="#motor" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Motor
              </a>
              <a href="#transmision" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Transmisión
              </a>
              <a href="#suspension" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Suspensión
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Calle 123 #45-67, Bogotá</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">+57 300 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">info@motorepuestosedward.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Lun - Sáb: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">© 2024 MotoRepuestos Edward. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
