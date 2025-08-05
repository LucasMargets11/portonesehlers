import React, { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, User, ChevronDown, Shield, Clock, Award } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWhatsAppButton, setShowWhatsAppButton] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Mostrar el botón cuando se haga scroll más de 50px (apenas comience el scroll)
      setShowWhatsAppButton(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Simular tiempo de carga
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 segundos de carga

    return () => clearTimeout(timer);
  }, []);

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
      `Hola! Quiero programar una visita.\n` +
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
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      const rect = aboutSection.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const targetY = rect.top + scrollTop;
      window.scrollTo({
        top: targetY,
        behavior: 'smooth'
      });
    }
  };

  // Header Contact Component
  function HeaderContact() {
    return (
      <div className="text-red-600 w-full sm:w-auto flex flex-col items-center sm:flex-row gap-2 sm:gap-4">
        {/* Teléfonos agrupados */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-4">
          <div className="flex items-center gap-1 sm:gap-2 hover:text-red-700 transition-colors">
            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
            <a href="tel:+543516503404" className="font-semibold text-lg sm:text-lg transition-all duration-200 hover:scale-105 hover:shadow-md hover:bg-red-50 px-2 rounded">
              351 6503404
            </a>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 hover:text-red-700 transition-colors">
            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
            <a href="tel:+543518044952" className="font-semibold text-lg sm:text-lg transition-all duration-200 hover:scale-105 hover:shadow-md hover:bg-red-50 px-2 rounded">
              351 8044952
            </a>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 hover:text-red-700 transition-colors">
            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
            <a href="tel:+543514923068" className="font-semibold text-lg sm:text-lg transition-all duration-200 hover:scale-105 hover:shadow-md hover:bg-red-50 px-2 rounded">
              351 4923068
            </a>
          </div>
        </div>
        {/* Correo debajo en móvil, al lado en desktop */}
        <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-2">
          <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
          <a
            href="mailto:serviciotecnicoehlers@gmail.com"
            className="font-medium text-xs sm:text-base transition-all duration-200 hover:scale-105 hover:shadow-md hover:bg-red-50 px-2 rounded"
          >
            serviciotecnicoehlers@gmail.com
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
          className="max-h-10 sm:max-h-12 w-auto object-contain"
        />
        <span className="font-bold text-xs sm:text-lg hidden sm:inline">
          Servicio Técnico Ehlers
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
          <div className="text-center">
            <div className="mb-8">
              <img
                src="/logo1.png"
                alt="Logo Servicio Técnico Ehlers"
                className="w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-b from-white via-gray-50 to-gray-100 shadow-lg border-b-2 border-red-600 w-full">
        <div className="container mx-auto px-2 sm:px-4 flex flex-col sm:flex-row justify-between items-center py-2">
          {/* En móviles: Logo arriba (order-1), Contacto abajo (order-2).
              En desktop (sm): Contacto a la izquierda (order-1), Logo a la derecha (order-2). */}
          <div className="order-1 sm:order-2 mb-2 sm:mb-0">
            <HeaderLogo />
          </div>
          <div className="order-2 sm:order-1 w-full sm:w-auto">
            <HeaderContact />
          </div>
        </div>
      </header>


      {/* Hero Section with Video Background */}
      <section className="relative h-screen overflow-hidden flex items-start sm:items-center">
        {/* Video background */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/fondovid.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Overlay for darkening video */}
        <div className="absolute inset-0 bg-black opacity-30 z-10"></div>
        <div className="container mx-auto px-2 sm:px-4 h-full flex flex-col justify-center relative z-20">
          <div className="max-w-2xl mx-auto text-center pt-10 sm:pt-0 py-12 sm:py-24">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4 sm:mb-6">
              Servicio Técnico{' '}
    <span className="text-red-600 uppercase whitespace-nowrap" style={{ textShadow: '0 0 2px #000, 1px 1px 2px #000, -1px -1px 2px #000', display: 'inline' }}>EHLERS</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8">
              Especialistas en reparación y mantenimiento de portones automáticos.
            </p>

            {/* CTA Buttons - Desktop */}
            <div className="hidden sm:flex justify-center gap-4 mb-8">
              <div className="flex justify-center items-center gap-4 mb-8">
                <a
                  href="https://wa.me/5491158542227?text=Hola%2C%20quiero%20consultar%20por%20un%20servicio%20de%20portones%20autom%C3%A1ticos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition-all duration-200 hover:shadow-2xl hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contacto WhatsApp
                </a>
                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault();
                    scrollToAbout();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg transition-all duration-200 hover:shadow-2xl hover:scale-105"
                  style={{ alignSelf: 'center' }}
                >
                  <ChevronDown className="w-5 h-5" />
                  <span className="whitespace-nowrap">Más sobre nosotros</span>
                </a>
                <a
                  href="tel:+543516503404"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg transition-all duration-200 hover:shadow-2xl hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Llamar directo
                </a>
              </div>
            </div>

            {/* CTA Text - Mobile */}
            <div className="sm:hidden text-center mb-4">
              <p className="text-sm text-gray-300">
                ¿Necesitás ayuda inmediata? Llamanos al{' '}
                <a href="tel:+543516503404" className="text-white font-semibold">
                  351 6503404
                </a>
              </p>
              {/* CTA Buttons - Mobile */}
              <div className="flex flex-col gap-3 mt-6 items-center">
                <a
                  href="https://wa.me/5491158542227?text=Hola%2C%20quiero%20consultar%20por%20un%20servicio%20de%20portones%20autom%C3%A1ticos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition-all duration-200 w-full justify-center hover:shadow-2xl hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
                <button
                  onClick={scrollToAbout}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg transition-all duration-200 w-full justify-center hover:shadow-2xl hover:scale-105"
                  type="button"
                >
                  <ChevronDown className="w-5 h-5" />
                  Más sobre nosotros
                </button>
                <a
                  href="tel:+543516503404"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg transition-all duration-200 w-full justify-center hover:shadow-2xl hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Llamar directo
                </a>
              </div>
            </div>

            {/* Scroll Indicator - Mobile */}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-section" className="py-12 sm:py-24 bg-white">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 items-center">
            {/* Left Content - About Info */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
                  Sobre nuestros
                  <span className="text-red-600 block">Servicios Técnicos</span>
                </h2>
                <p className="text-base sm:text-m text-gray-600 leading-relaxed mb-4 sm:mb-6">
                  Con más de 25 años de experiencia en el rubro, nos especializamos en brindar
                  reparaciones y mantenmiento de portones automaticos.
                  Reparaciónes de motores, plaquetas electrónicas. Cambios de cables de acero, perfiles, ruedas levadizas y corredizas.  
                </p>
                <p className="text-sm sm:text-s text-gray-600 leading-relaxed">
                  Venta de automatizaciones levadizas y corredizas EHLERS.
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-m">Habilitados y asegurados</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Certificados y con cobertura de seguro completa</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-m">Urgencias 24/7</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Atención inmediata para reparaciones urgentes</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-m">Garantía de calidad</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Todo el trabajo respaldado por nuestra garantía</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-m">Presupuestos sin costo</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Cotizaciones sin compromiso para todos los servicios</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Service Images */}
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <div className="space-y-2 sm:space-y-4">
                  <div 
                    className="h-28 sm:h-48 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("/fondo2.png")'
                    }}
                  ></div>
                  <div 
                    className="h-20 sm:h-32 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("/frente.jpg")'
                    }}
                  ></div>
                </div>
                <div className="space-y-2 sm:space-y-4 pt-4 sm:pt-8">
                  <div 
                    className="h-20 sm:h-32 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("/foto1.jfif")'
                    }}
                  ></div>
                  <div 
                    className="h-28 sm:h-48 bg-cover bg-center rounded-lg shadow-lg"
                    style={{
                      backgroundImage: 'url("/foto2.jfif")'
                    }}
                  ></div>
                </div>
              </div>
              {/* Botón WhatsApp mucho más abajo */}
              <div className="flex justify-center mt-24 mb-2">
                <a
                  href="https://wa.me/5491158542227?text=Hola%2C%20quiero%20consultar%20por%20un%20servicio%20de%20portones%20autom%C3%A1ticos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition-all duration-200 border-2 border-white text-base sm:text-lg hover:shadow-2xl hover:scale-105"
                  style={{ boxShadow: '0 4px 16px rgba(34,197,94,0.15)' }}
                >
                  <MessageCircle className="w-6 h-6 text-white" />
                  Contacto directo WhatsApp
                </a>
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
        className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 group ${
          showWhatsAppButton ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10 pointer-events-none'
        }`}
        aria-label="Contactanos por WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />
        <div className="absolute right-full mr-2 sm:mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chatear por WhatsApp
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-800"></div>
        </div>
      </a>

      {/* Footer */}
      <footer className="bg-red-600 text-white py-3 sm:py-4">
        <div className="container mx-auto px-2 sm:px-4 text-center">
          <p className="text-xs sm:text-sm text-white">
            © 2025 Servicio Técnico Ehlers.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;