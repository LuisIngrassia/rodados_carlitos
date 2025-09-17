import { FaCar } from "react-icons/fa";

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

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <FaCar className="w-8 h-8"/>
            <span className="text-2xl font-bold">RodadosCarlitos</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            <a href="/" className="hover:text-accent transition-colors">Inicio</a>
            <a href="#inventario" className="hover:text-accent transition-colors">Inventario</a>
            <a href="#financiamiento" className="hover:text-accent transition-colors">Financiamiento</a>
            <a href="#contacto" className="hover:text-accent transition-colors">Contacto</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <PhoneIcon />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-1">
                <MailIcon />
                <span>info@RodadosCarlitos.com</span>
              </div>
            </div>
            <a href="#contacto" className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm">Contactar</a>
          </div>
        </div>
      </div>
    </header>
  )
}
