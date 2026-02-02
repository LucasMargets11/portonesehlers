import React, { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, User, ChevronDown, Shield, Clock, Award } from 'lucide-react';

function App() {
  const WHATSAPP_NUMBER = '5493518044952';
  const WHATSAPP_TEXT = 'Hola, quiero consultar por un servicio de portones automáticos';
  const encodedText = encodeURI(WHATSAPP_TEXT);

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
    let cleaned = value;

    if (name === 'name') {
      // Solo letras con acentos y espacios
      cleaned = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, '');
    } else if (name === 'phone') {
      // Solo dígitos
      cleaned = value.replace(/\D/g, '');
    }

    setFormData(prev => ({
      ...prev,
      [name]: cleaned
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const emailLine = formData.email ? `Email: ${formData.email}\n` : '';
    const message =
      `Hola! Quiero programar una visita.\n` +
      `Nombre: ${formData.name}\n` +
      `Teléfono: ${formData.phone}\n` +
      emailLine +
      `Mensaje: ${formData.message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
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
    const footer = document.querySelector('footer');
    if (footer) {
      const windowHeight = window.innerHeight;
      const elementPosition = footer.offsetTop - windowHeight;
      window.scrollTo({
        top: elementPosition,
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
            <a href="tel:+543516503404" className="font-semibold text-[10px] leading-none sm:text-sm md:text-base">
              351 6503404
            </a>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 hover:text-red-700 transition-colors">
            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
            <a href="tel:+543518044952" className="font-semibold text-[10px] leading-none sm:text-sm md:text-base">
              351 8044952
            </a>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 hover:text-red-700 transition-colors">
            <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
            <a href="tel:+543514923068" className="font-semibold text-[10px] leading-none sm:text-sm md:text-base">
              351 4923068
            </a>
          </div>
        </div>
        {/* Correo debajo en móvil, al lado en desktop */}
        <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-2">
          <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
          <a
            href="mailto:serviciotecnicoehlers@gmail.com"
            className="font-medium text-xs sm:text-base"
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
      <header className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-red-600 w-full">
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

      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:h-[95vh] flex items-center overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/videoehlers1.mp4"
          poster="/frente.jpg"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        {/* Overlay oscuro sobre el video */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-8 py-8 sm:py-0 h-full flex items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center w-full">
            {/* Left Content - Service Info */}
            <div className="text-white space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-none">
                <span className="block">SERVICIO TÉCNICO</span>
                <span className="block">PORTONES AUTOMÁTICOS</span>
                <span className="text-red-600 block text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none mt-2">EHLERS</span>
              </h1>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="text-white font-medium">Reparaciones y mantenimiento</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="text-white font-medium">Presupuestos sin cargo</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="text-white font-medium">Atención de urgencias 24/7</span>
                </div>
              </div>
            </div>

            {/* Right Content - Quote Form */}
            <div className="bg-white rounded-lg shadow-2xl p-3 sm:p-4 lg:p-5 w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
              <div className="text-center mb-3 sm:mb-4">
                <h2 className="text-sm sm:text-base lg:text-lg font-bold text-gray-800 mb-1">
                  Comunicate con nosotros
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Programá tu visita
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-3">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1">
                    Nombre completo *
                  </label>
                  <div className="relative">
                    <User className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-3 sm:h-3" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{2,}"
                      title="Solo letras y espacios (mínimo 2 caracteres)"
                      className="w-full pl-8 sm:pl-7 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="Ingresá tu nombre"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1">
                    Teléfono *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-3 sm:h-3" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      inputMode="numeric"
                      pattern="\d{6,15}"
                      title="Solo números (6 a 15 dígitos)"
                      className="w-full pl-8 sm:pl-7 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="3516503404"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">
                    Email 
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-3 sm:h-3" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      /* required eliminado */
                      className="w-full pl-8 sm:pl-7 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors text-xs"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-1">
                    Mensaje
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-2 top-2 text-gray-400 w-4 h-4 sm:w-3 sm:h-3" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full pl-8 sm:pl-7 pr-2 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors resize-none text-xs"
                      placeholder="Contanos sobre tu proyecto..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-2 rounded transition-all duration-200 flex items-center justify-center gap-1 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-xs"
                >
                  {isSubmitting ? (
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <MessageCircle className="w-3 h-3" />
                      Enviar por WhatsApp
                    </>
                  )}
                </button>
              </form>

              <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-600">
                  O escribinos:{' '}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 font-semibold hover:underline"
                  >
                    +{WHATSAPP_NUMBER}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center text-white hover:text-red-400 transition-colors group"
            aria-label="Ir a la sección sobre nosotros"
          >
            <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10 group-hover:opacity-100 group-hover:text-red-600 animate-bounce" />
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-section" className="py-12 sm:py-24 bg-white">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 items-center">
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
                      backgroundImage: 'url("/portonia.jpg")'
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
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition-all duration-200 border-2 border-white text-base sm:text-lg"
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
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`}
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