export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  images: string[]
  availability: "En Stock" | "Pocas Unidades" | "Bajo Pedido" | "Agotado"
  category: string
  description: string
  specifications: Record<string, string>
  features: string[]
  stock: number
  sku: string
  rating: number
  reviewCount: number
  isOnSale: boolean
  tags: string[]
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
  productCount: number
}

export interface Brand {
  id: string
  name: string
  logo?: string
  description: string
  productCount: number
}

// Categories data
export const categories: Category[] = [
  {
    id: "frenos",
    name: "Frenos",
    description: "Pastillas, discos y sistemas de frenado",
    icon: "brake-disc",
    productCount: 45,
  },
  {
    id: "motor",
    name: "Motor",
    description: "Bujías, filtros y componentes del motor",
    icon: "engine",
    productCount: 78,
  },
  {
    id: "transmision",
    name: "Transmisión",
    description: "Cadenas, piñones y embragues",
    icon: "gear",
    productCount: 32,
  },
  {
    id: "suspension",
    name: "Suspensión",
    description: "Amortiguadores y componentes de suspensión",
    icon: "spring",
    productCount: 28,
  },
  {
    id: "filtros",
    name: "Filtros",
    description: "Filtros de aire, aceite y combustible",
    icon: "filter",
    productCount: 56,
  },
  {
    id: "electrico",
    name: "Eléctrico",
    description: "Baterías, luces y componentes eléctricos",
    icon: "zap",
    productCount: 41,
  },
]

// Brands data
export const brands: Brand[] = [
  {
    id: "yamaha",
    name: "Yamaha",
    description: "Repuestos originales y compatibles para motocicletas Yamaha",
    productCount: 89,
  },
  {
    id: "honda",
    name: "Honda",
    description: "Piezas de calidad para toda la línea Honda",
    productCount: 76,
  },
  {
    id: "kawasaki",
    name: "Kawasaki",
    description: "Repuestos para motocicletas deportivas y urbanas Kawasaki",
    productCount: 54,
  },
  {
    id: "suzuki",
    name: "Suzuki",
    description: "Componentes originales y aftermarket para Suzuki",
    productCount: 43,
  },
  {
    id: "ktm",
    name: "KTM",
    description: "Repuestos para motocicletas de alto rendimiento KTM",
    productCount: 38,
  },
  {
    id: "bajaj",
    name: "Bajaj",
    description: "Piezas para la popular línea de motocicletas Bajaj",
    productCount: 67,
  },
  {
    id: "tvs",
    name: "TVS",
    description: "Repuestos para motocicletas TVS Apache y otros modelos",
    productCount: 29,
  },
  {
    id: "hero",
    name: "Hero",
    description: "Componentes para motocicletas Hero MotoCorp",
    productCount: 31,
  },
]

// Products database
export const products: Product[] = [
  {
    id: 1,
    name: "Pastillas de Freno Delanteras Premium",
    brand: "Yamaha",
    price: 45000,
    originalPrice: 55000,
    images: [
      "/productos/pastillas-freno-yamaha-1.jpg",
      "/productos/pastillas-freno-yamaha-2.jpg",
      "/productos/pastillas-freno-yamaha-3.jpg",
    ],
    availability: "En Stock",
    category: "Frenos",
    description:
      "Pastillas de freno originales para modelos Yamaha R15, FZ, MT. Fabricadas con materiales de alta calidad que garantizan un frenado seguro y duradero. Diseñadas específicamente para soportar altas temperaturas y proporcionar una respuesta de frenado consistente.",
    specifications: {
      Marca: "Yamaha",
      "Modelo Compatible": "R15, FZ, MT-15, MT-03",
      Material: "Cerámica Premium",
      Posición: "Delanteras",
      Garantía: "12 meses",
      "Código OEM": "YAM-BP-001",
      Peso: "180g",
      Dimensiones: "65x45x8mm",
    },
    features: [
      "Material cerámico de alta resistencia",
      "Excelente disipación de calor",
      "Bajo nivel de ruido durante el frenado",
      "Larga durabilidad - hasta 15,000 km",
      "Instalación fácil sin modificaciones",
      "Resistente a la corrosión",
      "Frenado progresivo y suave",
    ],
    stock: 15,
    sku: "YAM-BP-001",
    rating: 4.8,
    reviewCount: 24,
    isOnSale: true,
    tags: ["original", "premium", "yamaha", "frenos", "delanteras"],
  },
  {
    id: 2,
    name: "Filtro de Aire Deportivo K&N",
    brand: "Honda",
    price: 32000,
    images: ["/productos/filtro-aire-honda-1.jpg", "/productos/filtro-aire-honda-2.jpg"],
    availability: "Pocas Unidades",
    category: "Filtros",
    description:
      "Filtro de aire de alto rendimiento K&N para Honda CBR, CB. Mejora el flujo de aire y la potencia del motor. Lavable y reutilizable, ofrece una excelente protección contra partículas mientras maximiza el rendimiento.",
    specifications: {
      Marca: "K&N (Compatible Honda)",
      "Modelo Compatible": "CBR 150R, CB 160F, CBR 250R",
      Material: "Algodón oiled",
      Tipo: "Deportivo de alto flujo",
      Garantía: "24 meses",
      "Código K&N": "HA-1596",
      Eficiencia: "99.5%",
      "Incremento de flujo": "15-20%",
    },
    features: [
      "Incrementa potencia hasta 3HP",
      "Lavable y reutilizable",
      "Filtración superior al 99%",
      "Mejora la respuesta del acelerador",
      "Reduce restricción de aire",
      "Garantía de por vida",
    ],
    stock: 8,
    sku: "HON-AF-002",
    rating: 4.6,
    reviewCount: 18,
    isOnSale: false,
    tags: ["deportivo", "k&n", "honda", "filtro", "rendimiento"],
  },
  {
    id: 3,
    name: "Cadena de Transmisión 520 O-Ring",
    brand: "Kawasaki",
    price: 78000,
    originalPrice: 85000,
    images: ["/productos/cadena-transmision-kawasaki-1.jpg", "/productos/cadena-transmision-kawasaki-2.jpg"],
    availability: "En Stock",
    category: "Transmisión",
    description:
      "Cadena reforzada 520 con sellos O-Ring para modelos deportivos Kawasaki. Fabricada con acero de alta resistencia y tratamiento térmico especial. Los sellos O-Ring mantienen la lubricación y extienden la vida útil significativamente.",
    specifications: {
      Marca: "DID (OEM Kawasaki)",
      "Modelo Compatible": "Ninja 300, Z300, Versys-X 300",
      Paso: "520",
      Eslabones: "110",
      "Resistencia tensil": "3,200 lbs",
      Tipo: "O-Ring sealed",
      "Código DID": "520VX3-110",
      Peso: "1.8 kg",
    },
    features: [
      "Sellos O-Ring para mayor durabilidad",
      "Acero tratado térmicamente",
      "Resistencia superior a la tracción",
      "Lubricación de larga duración",
      "Eslabones de conexión incluidos",
      "Vida útil extendida hasta 25,000 km",
    ],
    stock: 12,
    sku: "KAW-CH-003",
    rating: 4.9,
    reviewCount: 31,
    isOnSale: true,
    tags: ["cadena", "520", "o-ring", "kawasaki", "did"],
  },
  {
    id: 4,
    name: "Bujías Iridium NGK",
    brand: "Suzuki",
    price: 25000,
    images: ["/productos/bujias-iridium-suzuki-1.jpg"],
    availability: "En Stock",
    category: "Motor",
    description:
      "Bujías de iridium NGK para mejor rendimiento y durabilidad. El electrodo de iridium proporciona una chispa más fuerte y consistente, mejorando la combustión y reduciendo el consumo de combustible.",
    specifications: {
      Marca: "NGK",
      "Modelo Compatible": "GSX-R 150, Gixxer 155, GSX-S 150",
      Material: "Iridium",
      "Código NGK": "CR8EIX",
      Rosca: "M12 x 1.25",
      "Alcance rosca": "19mm",
      "Grado térmico": "8",
      Gap: "0.8mm",
    },
    features: [
      "Electrodo de iridium de larga duración",
      "Mejor arranque en frío",
      "Reducción en consumo de combustible",
      "Chispa más fuerte y estable",
      "Resistencia a la corrosión",
      "Vida útil hasta 30,000 km",
    ],
    stock: 25,
    sku: "SUZ-SP-004",
    rating: 4.7,
    reviewCount: 42,
    isOnSale: false,
    tags: ["bujias", "iridium", "ngk", "suzuki", "motor"],
  },
  {
    id: 5,
    name: "Amortiguador Trasero Ajustable YSS",
    brand: "KTM",
    price: 180000,
    originalPrice: 200000,
    images: ["/productos/amortiguador-trasero-ktm-1.jpg"],
    availability: "Bajo Pedido",
    category: "Suspensión",
    description:
      "Amortiguador trasero ajustable YSS para modelos KTM Duke, RC. Construcción de alta calidad con ajustes de precarga y rebote. Mejora significativamente la estabilidad y comodidad de manejo.",
    specifications: {
      Marca: "YSS",
      "Modelo Compatible": "Duke 200, Duke 390, RC 200, RC 390",
      Longitud: "320mm",
      Ajustes: "Precarga y rebote",
      Material: "Aluminio anodizado",
      "Tipo de gas": "Nitrógeno",
      "Código YSS": "MZ456-320TRL",
      Peso: "2.1 kg",
    },
    features: [
      "Ajuste de precarga por llave",
      "Ajuste de rebote en 16 posiciones",
      "Construcción con gas nitrógeno",
      "Cuerpo de aluminio anodizado",
      "Mejora estabilidad en curvas",
      "Reducción de transferencia de peso",
    ],
    stock: 3,
    sku: "KTM-AS-005",
    rating: 4.5,
    reviewCount: 15,
    isOnSale: true,
    tags: ["amortiguador", "yss", "ajustable", "ktm", "suspension"],
  },
  {
    id: 6,
    name: "Kit de Embrague Completo Valeo",
    brand: "Bajaj",
    price: 95000,
    originalPrice: 110000,
    images: ["/productos/kit-embrague-bajaj-1.jpg"],
    availability: "En Stock",
    category: "Transmisión",
    description:
      "Kit completo de embrague Valeo para Bajaj Pulsar, Dominar. Incluye discos de fricción, discos de acero, resortes y rodamiento. Fabricado con materiales de primera calidad para máxima durabilidad.",
    specifications: {
      Marca: "Valeo",
      "Modelo Compatible": "Pulsar 200NS, Pulsar 220F, Dominar 400",
      "Discos fricción": "7 unidades",
      "Discos acero": "6 unidades",
      Resortes: "6 unidades premium",
      "Código Valeo": "BAJ-CK-850",
      Material: "Fibra de carbono",
      Garantía: "18 meses",
    },
    features: [
      "Kit completo listo para instalar",
      "Discos de fibra de carbono",
      "Resortes de alta resistencia",
      "Rodamiento de embrague incluido",
      "Instalación directa sin modificaciones",
      "Durabilidad superior al original",
    ],
    stock: 7,
    sku: "BAJ-CK-006",
    rating: 4.4,
    reviewCount: 28,
    isOnSale: true,
    tags: ["embrague", "kit", "valeo", "bajaj", "completo"],
  },
  {
    id: 7,
    name: "Disco de Freno Delantero Brembo",
    brand: "Yamaha",
    price: 85000,
    images: ["/productos/disco-freno-brembo-yamaha-1.jpg"],
    availability: "En Stock",
    category: "Frenos",
    description:
      "Disco de freno delantero Brembo de alta performance. Diseño flotante con ventilación radial para máxima disipación de calor. Compatible con modelos deportivos Yamaha.",
    specifications: {
      Marca: "Brembo",
      "Modelo Compatible": "R15 V3, R15 V4, MT-15",
      Diámetro: "282mm",
      Espesor: "4.5mm",
      Tipo: "Flotante ventilado",
      Material: "Acero inoxidable",
      "Código Brembo": "68B407A7",
      Peso: "1.2 kg",
    },
    features: [
      "Diseño flotante para mejor disipación",
      "Ventilación radial optimizada",
      "Acero inoxidable de alta calidad",
      "Frenado progresivo y potente",
      "Resistente a la deformación",
      "Compatibilidad OEM perfecta",
    ],
    stock: 6,
    sku: "YAM-BD-007",
    rating: 4.9,
    reviewCount: 19,
    isOnSale: false,
    tags: ["disco", "freno", "brembo", "yamaha", "flotante"],
  },
  {
    id: 8,
    name: "Batería Gel Yuasa YTX9-BS",
    brand: "Honda",
    price: 68000,
    images: ["/productos/bateria-gel-yuasa-honda-1.jpg"],
    availability: "En Stock",
    category: "Eléctrico",
    description:
      "Batería de gel Yuasa libre de mantenimiento. Tecnología AGM con electrolito gelificado para mayor durabilidad y resistencia a vibraciones. Ideal para motocicletas de media cilindrada.",
    specifications: {
      Marca: "Yuasa",
      "Modelo Compatible": "CBR 250R, CB 300F, CBR 300R",
      Voltaje: "12V",
      Capacidad: "8Ah",
      Dimensiones: "150x87x105mm",
      Tipo: "AGM Gel",
      "CCA (Cold Cranking Amps)": "135A",
      Peso: "2.8 kg",
    },
    features: [
      "Libre de mantenimiento",
      "Tecnología AGM con gel",
      "Resistente a vibraciones",
      "Larga vida útil",
      "Arranque confiable en frío",
      "Sellada herméticamente",
    ],
    stock: 10,
    sku: "HON-BT-008",
    rating: 4.6,
    reviewCount: 33,
    isOnSale: false,
    tags: ["bateria", "yuasa", "gel", "honda", "12v"],
  },
]

// Utility functions
export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category.toLowerCase() === categoryId.toLowerCase())
}

export function getProductsByBrand(brandName: string): Product[] {
  return products.filter((product) => product.brand.toLowerCase() === brandName.toLowerCase())
}

export function searchProducts(query: string): Product[] {
  const searchTerm = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
  )
}

export function getRelatedProducts(productId: number, limit = 4): Product[] {
  const currentProduct = getProductById(productId)
  if (!currentProduct) return []

  const related = products
    .filter((product) => product.id !== productId)
    .filter((product) => product.category === currentProduct.category || product.brand === currentProduct.brand)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)

  return related
}

export function getFeaturedProducts(limit = 6): Product[] {
  return products
    .filter((product) => product.rating >= 4.5 && product.availability === "En Stock")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)
}

export function getOnSaleProducts(limit = 8): Product[] {
  return products
    .filter((product) => product.isOnSale && product.originalPrice)
    .sort((a, b) => {
      const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) * 100 : 0
      const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) * 100 : 0
      return discountB - discountA
    })
    .slice(0, limit)
}
