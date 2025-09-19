"use client"

import { useState } from "react"
import { MessageCircle, X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsAppClick = (type?: string) => {
    const phoneNumber = "573001234567" // Placeholder - user will provide actual number
    let message = ""

    switch (type) {
      case "product":
        message = "Hola! Me interesa obtener información sobre un producto específico."
        break
      case "support":
        message = "Hola! Necesito soporte técnico para mi motocicleta."
        break
      case "quote":
        message = "Hola! Me gustaría solicitar una cotización para varios repuestos."
        break
      default:
        message = "Hola! Me interesa obtener información sobre sus repuestos de motocicleta."
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
    setIsOpen(false)
  }

  return (
    <>
      {/* WhatsApp Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 max-w-[calc(100vw-3rem)]">
          <Card className="shadow-2xl border-green-200">
            <CardHeader className="bg-green-600 text-white rounded-t-lg pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">MotoRepuestos Edward</CardTitle>
                    <p className="text-sm text-green-100">Soporte en línea</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 h-8 w-8"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div className="text-sm text-muted-foreground mb-4">¡Hola! ¿En qué podemos ayudarte hoy?</div>

              <Button
                variant="outline"
                className="w-full justify-start text-left h-auto p-3 bg-transparent"
                onClick={() => handleWhatsAppClick("product")}
              >
                <div>
                  <div className="font-medium">Consulta de Productos</div>
                  <div className="text-xs text-muted-foreground">Información sobre repuestos</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start text-left h-auto p-3 bg-transparent"
                onClick={() => handleWhatsAppClick("support")}
              >
                <div>
                  <div className="font-medium">Soporte Técnico</div>
                  <div className="text-xs text-muted-foreground">Ayuda con instalación</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start text-left h-auto p-3 bg-transparent"
                onClick={() => handleWhatsAppClick("quote")}
              >
                <div>
                  <div className="font-medium">Solicitar Cotización</div>
                  <div className="text-xs text-muted-foreground">Precios para múltiples productos</div>
                </div>
              </Button>

              <div className="flex items-center space-x-2 text-xs text-muted-foreground pt-2 border-t">
                <Clock className="h-3 w-3" />
                <span>Respondemos en menos de 5 minutos</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="lg"
          className="rounded-full h-14 w-14 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 motorcycle-hover relative"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}

          {/* Online indicator */}
          <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
        </Button>
      </div>
    </>
  )
}
