import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter } from "./ui/card";

const CalendarIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
)

const GaugeIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const FuelIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)

const EyeIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const featuredCars = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    price: 18500,
    mileage: 45000,
    fuel: "Gasolina",
    image: "/toyota-corolla-2020-sedan-silver.jpg",
    featured: true,
  },
  {
    id: 2,
    brand: "Honda",
    model: "Civic",
    year: 2019,
    price: 17200,
    mileage: 52000,
    fuel: "Gasolina",
    image: "/honda-civic-2019-sedan-blue.jpg",
    featured: true,
  },
  {
    id: 3,
    brand: "Nissan",
    model: "Sentra",
    year: 2021,
    price: 19800,
    mileage: 28000,
    fuel: "Gasolina",
    image: "/nissan-sentra-2021-sedan-white.jpg",
    featured: true,
  },
  {
    id: 4,
    brand: "Hyundai",
    model: "Elantra",
    year: 2020,
    price: 16900,
    mileage: 38000,
    fuel: "Gasolina",
    image: "/hyundai-elantra-2020-sedan-red.jpg",
    featured: true,
  },
]

export default function FeaturedCars() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Autos Destacados</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra selección de vehículos más populares, todos verificados y listos para entregar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredCars.map((car) => (
            <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={car.image || "/placeholder.svg"}
                  alt={`${car.brand} ${car.model} ${car.year}`}
                  className="w-full h-48 object-cover"
                />
                {car.featured && <Badge className="absolute top-2 left-2 bg-accent">Destacado</Badge>}
              </div>

              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-2">
                  {car.brand} {car.model} {car.year}
                </h3>
                <div className="text-2xl font-bold text-accent mb-3">${car.price.toLocaleString()}</div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CalendarIcon />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GaugeIcon />
                    <span>{car.mileage.toLocaleString()} km</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FuelIcon />
                    <span>{car.fuel}</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0 gap-2">
                <a href={`/auto/${car.id}`} className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-border hover:bg-accent hover:text-accent-foreground transition-colors">
                  <EyeIcon />
                  <span className="ml-1">Ver Detalles</span>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <a href="/inventario" className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-border hover:bg-accent hover:text-accent-foreground transition-colors">
            Ver Todo el Inventario
          </a>
        </div>
      </div>
    </section>
  )
}
