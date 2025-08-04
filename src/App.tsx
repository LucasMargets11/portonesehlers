import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, User, Send, ChevronDown, Shield, Clock, Award } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construir mensaje para WhatsApp
    const whatsappNumber = '5491158542227';
    const message =
      `Hola! Quiero solicitar un presupuesto.\n` +
      `Nombre: ${formData.name}\n` +
      `Teléfono: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Mensaje: ${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const scrollToAbout = () => {
    document.getElementById('about-section')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  // Header Contact Component
  function HeaderContact() {
    return (
      <div className="flex flex-col sm:flex-row items-center gap-4 text-red-600">
        <div className="flex items-center gap-2 hover:text-red-700 transition-colors">
          <Phone className="w-5 h-5" />
          <a href="tel:+5411585422227" className="font-semibold text-lg">
            +54 11 5854-2227
          </a>
        </div>
        <div className="flex items-center gap-2 hover:text-red-700 transition-colors">
          <Mail className="w-5 h-5" />
          <a href="mailto:agportones@hotmail.com" className="font-medium">
            portonesehlers@gmail.com
          </a>
        </div>
      </div>
    );
  }

  // Header Logo Component
  function HeaderLogo() {
    return (
      <div className="flex items-center gap-2 text-gray-800">
        <img
          src="/logo1.png"
          alt="Logo Servicio Técnico Ehlers"
          className="max-h-12 w-auto object-contain"
          style={{height: '48px'}}
        />
        <span className="font-bold text-lg">Servicio Técnico Ehlers</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-red-600 w-full h-14 min-h-[56px] flex items-center">
        <div className="container mx-auto px-4 w-full flex justify-between items-center h-full">
          <HeaderContact />
          <HeaderLogo />
        </div>
      </header>

      {/* Hero Section - Contained within viewport */}
      <section className="relative h-screen flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 items-center w-full">
            {/* Left Content - Service Info */}
            <div className="text-white space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Servicios Técnicos
                <span className="text-red-400 block">Profesionales</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                Instalación, reparación y mantenimiento de portones automáticos. 
                Mano de obra de calidad y resultados confiables.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-lg">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span>Atención de urgencias 24/7</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span>Habilitados y asegurados</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span>Presupuestos sin cargo</span>
                </div>
              </div>
            </div>

            {/* Right Content - Quote Form */}
            <div className="bg-white rounded-lg shadow-2xl p-4 max-w-xs ml-auto">
              <div className="text-center mb-4">
                <h2 className="text-base font-bold text-gray-800 mb-1">
                  Solicitá tu presupuesto y te contactamos a la brevedad
                </h2>
                <p className="text-xs text-gray-600">
                  ¡Obtené tu presupuesto gratis hoy!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1">
                    Nombre completo *
                  </label>
                  <div className="relative">
                    <User className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="Ingresá tu nombre completo"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1">
                    Teléfono *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="Ej: +54 11 XXXX-XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">
                    Correo electrónico *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-1">
                    Mensaje
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-2 top-2 text-gray-400 w-3 h-3" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full pl-8 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors resize-none text-xs"
                      placeholder="Contanos sobre tu proyecto..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-2 px-3 rounded transition-all duration-200 flex items-center justify-center gap-1 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-xs"
                >
                  {isSubmitting ? (
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send className="w-3 h-3" />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>

              <div className="mt-2 pt-2 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-600">
                  O llamanos directamente al{' '}
                  <a href="tel:+5493513243179" className="text-red-600 font-semibold hover:underline">
                    +54 11 5854-2227
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center text-white hover:text-red-400 transition-colors group"
            aria-label="Ir a la sección sobre nosotros"
          >
            <span className="text-sm mb-2 opacity-80 group-hover:opacity-100">Saber más</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-section" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content - About Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                  Sobre nuestros
                  <span className="text-red-600 block">Servicios Técnicos</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Con más de 15 años de experiencia en el rubro, nos especializamos en brindar
                  soluciones integrales para portones automáticos en hogares y comercios.
                  Nuestro equipo de técnicos certificados garantiza que cada instalación y reparación
                  cumpla con los más altos estándares de calidad y seguridad.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Desde urgencias hasta instalaciones completas, nos comprometemos a ofrecer un servicio
                  confiable que mantiene tu propiedad segura y accesible.
                </p>
              </div>

              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Habilitados y asegurados</h3>
                    <p className="text-gray-600 text-sm">Certificados y con cobertura de seguro completa</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Urgencias 24/7</h3>
                    <p className="text-gray-600 text-sm">Atención inmediata para reparaciones urgentes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Garantía de calidad</h3>
                    <p className="text-gray-600 text-sm">Todo el trabajo respaldado por nuestra garantía</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Presupuestos gratis</h3>
                    <p className="text-gray-600 text-sm">Cotizaciones sin compromiso para todos los servicios</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Service Images */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div 
                    className="h-48 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop")'
                    }}
                  ></div>
                  <div 
                    className="h-32 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop")'
                    }}
                  ></div>
                </div>
                <div className="space-y-4 pt-8">
                  <div 
                    className="h-32 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop")'
                    }}
                  ></div>
                  <div 
                    className="h-48 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop")'
                    }}
                  ></div>
                </div>
              </div>
              
              {/* Call to Action */}
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">¿Listo para empezar?</h3>
                <p className="text-gray-600 mb-4">Contactanos hoy para tu presupuesto gratis</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:+5411585422227"
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Llamar ahora
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5491158542227?text=Hola%2C%20quiero%20consultar%20por%20un%20servicio%20de%20portones%20autom%C3%A1ticos"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 group"
        aria-label="Contactanos por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chatear por WhatsApp
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-800"></div>
        </div>
      </a>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Servicio Técnico Ehlers. Todos los derechos reservados. | Desarrollado por Lucas Margets
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;