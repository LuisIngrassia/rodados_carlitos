import { FaCar, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const PhoneIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
)

const MailIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const MapPinIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <a href="/" className="flex items-center gap-2 mb-4">
              <FaCar className="h-8 w-8" />
              <span className="text-2xl font-bold">RodadosCarlitos</span>
            </a>
            <p className="text-primary-foreground/80 mb-4">
              Tu concesionaria de confianza para autos usados de calidad. Más de 10 años ayudando a familias a encontrar
              su vehículo ideal.
            </p>
            <div className="flex gap-4">
              <a aria-label="Facebook" href="#" className="hover:text-accent"><FaFacebookF /></a>
              <a aria-label="Instagram" href="#" className="hover:text-accent"><FaInstagram /></a>
              <a aria-label="Twitter" href="#" className="hover:text-accent"><FaTwitter /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#inventario" className="hover:text-accent transition-colors">Inventario</a></li>
              <li><a href="#financiamiento" className="hover:text-accent transition-colors">Financiamiento</a></li>
              <li><a href="#garantia" className="hover:text-accent transition-colors">Garantía</a></li>
              <li><a href="#servicios" className="hover:text-accent transition-colors">Servicios</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Marcas Populares</h3>
            <ul className="space-y-2">
              <li><a href="#toyota" className="hover:text-accent transition-colors">Toyota</a></li>
              <li><a href="#honda" className="hover:text-accent transition-colors">Honda</a></li>
              <li><a href="#nissan" className="hover:text-accent transition-colors">Nissan</a></li>
              <li><a href="#hyundai" className="hover:text-accent transition-colors">Hyundai</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <PhoneIcon />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MailIcon />
                <span>info@RodadosCarlitos.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPinIcon />
                <span>Av. Principal 123, Ciudad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">© 2024 RodadosCarlitos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
