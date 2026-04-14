import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Brain, 
  Store, 
  MessageCircle, 
  TrendingUp, 
  RefreshCw, 
  Clock, 
  DollarSign, 
  Target, 
  CheckCircle, 
  ArrowRightLeft,
  ChevronDown,
  Calendar,
  Layers,
  PhoneCall,
  Headphones,
  UserCheck,
  Users,
  Sparkles,
  Languages,
  Zap,
  Video,
  Cpu,
  FileText,
  Calculator,
  AlertTriangle,
  Database,
  Smartphone,
  Bot,
  BarChart3,
  ShieldCheck,
  FileCheck,
  List,
  AlertOctagon,
  Search,
  Upload,
  UserCog,
  MessageSquareMore,
  Cloud,
  Lock,
  Key,
  Mic,
  LayoutDashboard,
  CheckSquare,
  Globe,
  X,
  Share2,
  Network,
  Beef
} from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Handle scroll for navbar transparency effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Branding Colors
  const colors = {
    bgLight: '#F7FBFF',
    cyan: '#00C8FF',
    deepBlue: '#005AB7',
    orange: '#F06000',
    black: '#040308',
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-[#00C8FF] selection:text-white" style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: colors.bgLight, color: colors.black }}>
      
      {/* Styles */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800&display=swap');
          
          .glass-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(0, 200, 255, 0.1);
            box-shadow: 0 10px 30px -10px rgba(0, 90, 183, 0.15);
          }
          
          .neon-border-hover:hover {
            border-color: #00C8FF;
            box-shadow: 0 0 15px rgba(0, 200, 255, 0.3);
          }

          .gradient-text {
            background: linear-gradient(90deg, #005AB7 0%, #00C8FF 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          
          .gradient-bg {
            background: linear-gradient(135deg, #005AB7 0%, #00C8FF 100%);
          }

          .whatsapp-gradient {
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src="https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/aiclon/IMAGOTI%C2%B4PO%20PNG%20ORIGINAL.png" 
              alt="AICLON Logo" 
              className="h-10 w-auto object-contain"
            />
          </div>
          <div className="hidden lg:flex space-x-6 text-xs font-semibold tracking-wide">
            {['Resumen', 'Diagnóstico', 'Servicios', 'Inversión'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="hover:text-[#00C8FF] transition-colors uppercase"
              >
                {item}
              </button>
            ))}
          </div>
          <button onClick={() => scrollToSection('inversión')} className="px-5 py-2 rounded-full font-bold text-white transition-transform hover:scale-105 shadow-lg shadow-orange-500/30" style={{ backgroundColor: colors.orange }}>
            Ver Costos
          </button>
        </div>
      </nav>

      {/* 1. Portada y Resumen Ejecutivo */}
      <header id="resumen" className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent -z-10 opacity-50"></div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#00C8FF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-[#F06000] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto text-center max-w-5xl">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#005AB7] font-semibold text-xs tracking-wider mb-6">
            PROPUESTA COMERCIAL • GANADERÍA MONTOYA
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Automatización y Cualificación de <br />
            <span className="text-[#005AB7]">Leads Ganaderos con IA</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 font-light max-w-3xl mx-auto">
            Implementación de <strong>Inteligencia Artificial 100% a medida</strong> para gestionar el flujo de 50 a 100+ leads diarios en WhatsApp, optimizando ventas y atención técnica.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="glass-card px-6 py-4 rounded-xl flex items-center gap-3">
                <MessageCircle className="text-[#005AB7]" size={20} />
                <div className="text-left">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Servicio 1</p>
                    <p className="font-bold text-sm">IA Omnicanal</p>
                </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-xl flex items-center gap-3 border-l-4 border-l-[#25D366]">
                <Bot className="text-[#128C7E]" size={20} />
                <div className="text-left">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Servicio 2</p>
                    <p className="font-bold text-sm">Agente + CRM</p>
                </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-xl flex items-center gap-3 border-l-4 border-l-[#F06000]">
                <TrendingUp className="text-[#F06000]" size={20} />
                <div className="text-left">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">Escalabilidad</p>
                    <p className="font-bold text-sm">Crecimiento</p>
                </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400">
            <ChevronDown />
        </div>
      </header>

      {/* 2. Diagnóstico del Problema */}
      <section id="diagnóstico" className="py-20 px-6 bg-white relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Desafíos en la Gestión de Leads Ganaderos</h2>
            <div className="h-1 w-20 bg-[#F06000] mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              La alta demanda de información sobre ganado requiere una respuesta inmediata y técnica que la gestión manual no logra cubrir eficientemente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-6 rounded-2xl border-t-4 border-t-red-500">
              <TrendingUp className="text-red-500 mb-4" size={32} />
              <h3 className="text-lg font-bold mb-2">Saturación de Leads</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Recepción de ~50 leads diarios con potencial de escalar a 100+, lo que genera cuellos de botella en la atención inicial por WhatsApp.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl border-t-4 border-t-orange-500">
              <Clock className="text-orange-500 mb-4" size={32} />
              <h3 className="text-lg font-bold mb-2">Tiempo de Respuesta</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                La demora en responder dudas sobre precios, pesos o disponibilidad causa que el interesado busque otras opciones en el mercado.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl border-t-4 border-t-yellow-500">
              <Calculator className="text-yellow-500 mb-4" size={32} />
              <h3 className="text-lg font-bold mb-2">Cotizaciones Manuales</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                El cálculo de costos según cantidad, raza y logística consume tiempo operativo que podría dedicarse al cierre de ventas.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl border-t-4 border-t-blue-500">
              <Brain className="text-blue-500 mb-4" size={32} />
              <h3 className="text-lg font-bold mb-2">Dudas Técnicas</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Necesidad de responder consultas avanzadas sobre genética, sanidad y procedencia de forma precisa y coherente 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Servicios Propuestos */}
      <section id="servicios" className="py-20 px-6 bg-[#F7FBFF] border-y border-blue-50">
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">La Solución AICLON</h2>
                <div className="h-1 w-20 bg-[#005AB7] mx-auto rounded-full"></div>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Implementación de una Inteligencia Artificial 100% a medida para Ganadería Montoya, diseñada para cualificar, cotizar y asesorar a cada cliente de forma experta.
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-stretch">
                {/* Funcionalidades IA */}
                <div className="lg:w-1/2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <div className="inline-block px-4 py-1 rounded-full bg-blue-100 text-[#005AB7] font-bold text-xs mb-6 relative z-10">CAPACIDADES</div>
                    <h3 className="text-2xl font-bold mb-6 text-[#005AB7] flex items-center gap-3 relative z-10">
                        <Bot size={28} /> IA Experta en Ganadería
                    </h3>
                    
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-start gap-3">
                            <MessageCircle className="text-[#00C8FF] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Cualificación Avanzada</strong>
                                <p className="text-sm text-gray-500">Identifica el perfil del comprador, tipo de ganado de interés y urgencia de compra mediante diálogos naturales.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <Calculator className="text-[#00C8FF] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Cotizaciones en Tiempo Real</strong>
                                <p className="text-sm text-gray-500">Entrenada para calcular precios basados en pesos, cantidades y condiciones específicas de Ganadería Montoya.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <Beef className="text-[#00C8FF] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Asesoría Técnica Especializada</strong>
                                <p className="text-sm text-gray-500">Responde dudas sobre razas, planes sanitarios, procedencia y logística de transporte con precisión quirúrgica.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <RefreshCw className="text-[#00C8FF] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Seguimientos Inteligentes</strong>
                                <p className="text-sm text-gray-500">Re-contacta a los leads interesados que no han cerrado la compra, manteniendo viva la oportunidad de venta.</p>
                            </div>
                        </li>
                    </ul>

                    <div className="mt-8 pt-6 border-t border-gray-100 relative z-10">
                        <h4 className="font-bold text-sm text-gray-800 mb-3">Proceso de Implementación:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="flex gap-2 items-center"><span className="w-5 h-5 rounded-full bg-blue-100 text-[#005AB7] flex items-center justify-center text-xs font-bold">1</span><span className="text-xs text-gray-600">Configuración y Acceso</span></div>
                            <div className="flex gap-2 items-center"><span className="w-5 h-5 rounded-full bg-blue-100 text-[#005AB7] flex items-center justify-center text-xs font-bold">2</span><span className="text-xs text-gray-600">Entrenamiento de la IA</span></div>
                            <div className="flex gap-2 items-center"><span className="w-5 h-5 rounded-full bg-blue-100 text-[#005AB7] flex items-center justify-center text-xs font-bold">3</span><span className="text-xs text-gray-600">Demo y Feedback</span></div>
                            <div className="flex gap-2 items-center"><span className="w-5 h-5 rounded-full bg-blue-100 text-[#005AB7] flex items-center justify-center text-xs font-bold">4</span><span className="text-xs text-gray-600">Conexión y Lanzamiento</span></div>
                        </div>
                    </div>
                </div>

                {/* Plataforma de Gestión */}
                <div className="lg:w-1/2 bg-white p-8 rounded-3xl shadow-sm border border-green-100 relative overflow-hidden border-t-4 border-t-[#25D366]">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <div className="inline-block px-4 py-1 rounded-full bg-green-100 text-[#128C7E] font-bold text-xs mb-6 relative z-10">HERRAMIENTA</div>
                    <h3 className="text-2xl font-bold mb-6 text-[#128C7E] flex items-center gap-3 relative z-10">
                        <LayoutDashboard size={28} /> Plataforma de Gestión
                    </h3>
                    
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-start gap-3">
                            <Smartphone className="text-[#25D366] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Bandeja de Entrada Inteligente</strong>
                                <p className="text-sm text-gray-500">Interfaz tipo WhatsApp Web. Permite transcribir notas de voz, mejorar mensajes con IA y crear fichas de cliente automáticamente.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <BarChart3 className="text-[#25D366] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Dashboard y Analítica</strong>
                                <p className="text-sm text-gray-500">Monitoreo en tiempo real de chats activos, cerrados y métricas de IA. Comparativa de rendimiento IA vs. humano.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <Database className="text-[#25D366] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Asistente de Base de Datos</strong>
                                <p className="text-sm text-gray-500">Permite hacer preguntas sobre las conversaciones (ej: "¿Cuántos clientes interesados en el proyecto X?").</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <UserCog className="text-[#25D366] shrink-0 mt-1" size={20} />
                            <div>
                                <strong className="text-gray-800 block mb-1">Derivación y Control</strong>
                                <p className="text-sm text-gray-500">La IA identifica cuándo es necesario pasar la conversación a un asesor humano y notifica al equipo.</p>
                            </div>
                        </li>
                    </ul>

                    <div className="mt-8 pt-6 border-t border-gray-100 relative z-10">
                        <h4 className="font-bold text-sm text-gray-800 mb-3">Beneficios Clave:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="flex gap-2 items-center"><CheckCircle className="text-[#25D366]" size={14} /><span className="text-xs text-gray-600">Extracción de datos clave</span></div>
                            <div className="flex gap-2 items-center"><CheckCircle className="text-[#25D366]" size={14} /><span className="text-xs text-gray-600">Reportes de errores IA</span></div>
                            <div className="flex gap-2 items-center"><CheckCircle className="text-[#25D366]" size={14} /><span className="text-xs text-gray-600">Almacenamiento de recursos</span></div>
                            <div className="flex gap-2 items-center"><CheckCircle className="text-[#25D366]" size={14} /><span className="text-xs text-gray-600">Identidad visual adaptable</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 4. Inversión */}
      <section id="inversión" className="py-20 px-6 bg-[#040308] text-white">
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">Estructura de Inversión</h2>
                <div className="h-1 w-20 bg-[#F06000] mx-auto rounded-full mb-4"></div>
                <p className="text-gray-400 max-w-2xl mx-auto">Propuesta ajustada a las necesidades de escalabilidad de Ganadería Montoya.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                {/* Implementación */}
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 border-t-2 border-t-[#00C8FF]">
                    <h3 className="text-sm font-bold text-[#00C8FF] uppercase tracking-widest mb-2">Pago Único</h3>
                    <h2 className="text-2xl font-bold text-white mb-1">Tarifa de Implementación</h2>
                    <div className="flex items-end gap-3 mb-6">
                        <p className="text-4xl font-black text-white">$1.200.000 <span className="text-sm font-normal text-gray-400">COP</span></p>
                    </div>
                    
                    <ul className="text-sm text-gray-300 space-y-3 mb-8">
                        <li className="flex gap-3 items-start"><CheckCircle className="text-[#00C8FF] shrink-0 mt-0.5" size={18} /> <span>Entrenamiento 100% a medida (Catálogo y Precios).</span></li>
                        <li className="flex gap-3 items-start"><CheckCircle className="text-[#00C8FF] shrink-0 mt-0.5" size={18} /> <span>Configuración de lógica de cotización avanzada.</span></li>
                        <li className="flex gap-3 items-start"><CheckCircle className="text-[#00C8FF] shrink-0 mt-0.5" size={18} /> <span>Integración con WhatsApp y Dashboard de gestión.</span></li>
                    </ul>

                    <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                        <h4 className="font-bold text-sm text-white mb-2">Forma de Pago:</h4>
                        <p className="text-xs text-gray-400 mb-1">• <strong>50% Inicial:</strong> $600.000 COP (Para iniciar montaje)</p>
                        <p className="text-xs text-gray-400">• <strong>50% Final:</strong> $600.000 COP (Al entregar demo funcional)</p>
                    </div>
                </div>

                {/* Mensualidad */}
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 border-t-2 border-t-[#25D366]">
                    <h3 className="text-sm font-bold text-[#25D366] uppercase tracking-widest mb-2">Recurrente</h3>
                    <h2 className="text-2xl font-bold text-white mb-1">Planes Mensuales</h2>
                    
                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/10">
                            <div>
                                <p className="text-xs text-[#25D366] font-bold uppercase">Hasta 1,000 conv.</p>
                                <p className="text-xl font-bold">$600.000 <span className="text-xs font-normal text-gray-400">/mes</span></p>
                            </div>
                            <Zap className="text-[#25D366]" size={20} />
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/10">
                            <div>
                                <p className="text-xs text-[#25D366] font-bold uppercase">Hasta 2,000 conv.</p>
                                <p className="text-xl font-bold">$800.000 <span className="text-xs font-normal text-gray-400">/mes</span></p>
                            </div>
                            <TrendingUp className="text-[#25D366]" size={20} />
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/10">
                            <div>
                                <p className="text-xs text-[#25D366] font-bold uppercase">Hasta 3,000 conv.</p>
                                <p className="text-xl font-bold">$1.000.000 <span className="text-xs font-normal text-gray-400">/mes</span></p>
                            </div>
                            <Rocket className="text-[#25D366]" size={20} />
                        </div>
                    </div>
                    
                    <ul className="text-sm text-gray-300 space-y-3 mb-4">
                        <li className="flex gap-3 items-start"><CheckCircle className="text-[#25D366] shrink-0 mt-0.5" size={18} /> <span>Soporte técnico y mantenimiento continuo.</span></li>
                        <li className="flex gap-3 items-start"><CheckCircle className="text-[#25D366] shrink-0 mt-0.5" size={18} /> <span>Actualizaciones de conocimiento de la IA.</span></li>
                    </ul>
                </div>
            </div>

            {/* Cronograma Genérico */}
            <div className="mt-16 max-w-5xl mx-auto bg-white/5 p-8 rounded-3xl border border-white/10">
                <h3 className="text-xl font-bold mb-6 text-center">Cronograma de Implementación (Por Servicio)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="text-center p-6">
                        <div className="w-12 h-12 rounded-full bg-[#005AB7] text-white flex items-center justify-center mx-auto mb-4 font-bold text-lg">1</div>
                        <h4 className="font-bold text-base mb-2">Semana 1</h4>
                        <p className="text-sm text-gray-400">Kickoff, levantamiento de información, diseño de flujos y configuración inicial de plataformas.</p>
                    </div>
                    <div className="text-center p-6 relative">
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-white/10 -z-10"></div>
                        <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center mx-auto mb-4 font-bold text-lg">2</div>
                        <h4 className="font-bold text-base mb-2">Semana 2</h4>
                        <p className="text-sm text-gray-400">Entrenamiento base, pruebas internas, ajustes de prompts, despliegue a producción y capacitación.</p>
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 5. Anexos */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-5xl text-center">
            <h2 className="text-2xl font-bold mb-4">Anexos Visuales</h2>
            <p className="text-gray-600 mb-10">Vistas previas de la Plataforma de Gestión y la interacción con la IA.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
                    <div 
                      className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-4 overflow-hidden cursor-pointer group"
                      onClick={() => setSelectedImage('https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/aiclon/echo_aiclon.png')}
                    >
                        <img src="https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/aiclon/echo_aiclon.png" alt="Interfaz de la Plataforma" className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                    </div>
                    <p className="text-sm font-bold text-gray-700">Dashboard de Gestión de Leads</p>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
                    <div 
                      className="aspect-video bg-green-50 rounded-xl flex items-center justify-center mb-4 overflow-hidden cursor-pointer group"
                      onClick={() => setSelectedImage('https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/aiclon/johana_ia_aiclon.png')}
                    >
                        <img src="https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/aiclon/johana_ia_aiclon.png" alt="Interacción con IA" className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                    </div>
                    <p className="text-sm font-bold text-gray-700">Interacción con la IA en WhatsApp</p>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-[#040308] text-white border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
            <p className="text-gray-500 text-sm mb-2">AICLON &copy; {new Date().getFullYear()}. Todos los derechos reservados.</p>
            <p className="text-gray-400 text-sm">
              Correo: <a href="mailto:admin@aiclon.io" className="hover:text-[#00C8FF] transition-colors">admin@aiclon.io</a> <span className="mx-2">|</span> 
              WhatsApp: <a href="https://wa.me/573046625550" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">+57 304 662 5550</a>
            </p>
        </div>
      </footer>

      {/* WhatsApp Widget */}
      <a 
        href="https://wa.me/573046625550" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 whatsapp-gradient text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Contactar por WhatsApp"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Image Zoom Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={selectedImage} 
            alt="Vista ampliada" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
};

export default App;
