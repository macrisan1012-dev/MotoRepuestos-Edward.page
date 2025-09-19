import { Search, Menu, User, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
              MR
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">MotoRepuestos</h1>
              <p className="text-sm text-muted-foreground">Edward</p>
            </div>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Buscar repuestos..." className="pl-10 pr-4" />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-6">
            <a href="#catalogo" className="text-sm font-medium hover:text-primary transition-colors">
              Catálogo
            </a>
            <a href="#marcas" className="text-sm font-medium hover:text-primary transition-colors">
              Marcas
            </a>
            <a href="#soporte" className="text-sm font-medium hover:text-primary transition-colors">
              Soporte
            </a>
            <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">
              Contacto
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-4 w-4" />
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menú</SheetTitle>
                  <SheetDescription>Navega por nuestras secciones</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-6">
                  <a href="#catalogo" className="text-sm font-medium hover:text-primary transition-colors">
                    Catálogo
                  </a>
                  <a href="#marcas" className="text-sm font-medium hover:text-primary transition-colors">
                    Marcas
                  </a>
                  <a href="#soporte" className="text-sm font-medium hover:text-primary transition-colors">
                    Soporte
                  </a>
                  <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">
                    Contacto
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
