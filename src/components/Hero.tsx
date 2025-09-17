import { FaCar } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { FaRobot } from "react-icons/fa";

const StarIcon = () => (
  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

export default function Hero() {
  return (
    <section
      className="relative bg-slate-900 text-white py-20"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance" style={{ color: '#ffffff' }}>
            Encuentra tu Auto Usado Perfecto
          </h1>
          <p className="text-xl md:text-2xl mb-8" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Miles de vehículos verificados con garantía y financiamiento disponible. Nuestro asistente virtual te ayuda a
            encontrar exactamente lo que buscas.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
            <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Buscar por marca, modelo o año..."
                className="flex-1 bg-white text-gray-900 px-3 py-2 rounded-md border border-gray-300"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-base font-medium"
              >
                <IoSearchOutline className="font-bold"/>
                <span>Buscar Autos</span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-purple-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FaCar className="w-8 h-8"/>
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#ffffff' }}>
                +500 Vehículos
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Amplio inventario actualizado diariamente</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <StarIcon />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#ffffff' }}>
                Garantía Incluida
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Todos nuestros autos incluyen garantía</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FaRobot />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#ffffff' }}>
                Asistente Virtual
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Te ayudamos a encontrar tu auto ideal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
