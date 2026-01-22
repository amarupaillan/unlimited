import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { 
  FaBolt,
  FaBell,
  FaFileAlt,
  FaCloud,
  FaDollarSign,
  FaWheelchair,
  FaMicrophoneAlt
} from 'react-icons/fa';

export function Features() {
  const features = [
    {
      icon: FaBolt,
      title: 'Motor de Match 3D',
      description:
        'Calcula en segundos la compatibilidad técnica, ergonómica y cultural entre candidato y puesto.'
    },
    {
      icon: FaFileAlt,
      title: 'Digital Passport',
      description:
        'Un perfil único con CV, skills blandas, condiciones de accesibilidad y status de verificación.'
    },
    {
      icon: FaMicrophoneAlt,
      title: 'Entrenador ERBIL',
      description:
        'Simulador de entrevistas con IA que entrena a los candidatos y genera feedback accionable.'
    },
    {
      icon: FaWheelchair,
      title: 'Match Ergonómico',
      description:
        'Cruza las necesidades de accesibilidad del candidato con la infraestructura real de la empresa.'
    },
    {
      icon: FaBell,
      title: 'Alertas Automatizadas',
      description:
        'Notificaciones cuando estás a pocas contrataciones de incumplir la ley o perder talento clave.'
    },
    {
      icon: FaCloud,
      title: 'Infraestructura Escalable',
      description:
        'Arquitectura en la nube lista para crecer con más empresas, candidatos y centros Teletón.'
    },
    {
      icon: FaDollarSign,
      title: 'Simulador de Costos',
      description:
        'Compara el costo de los ajustes razonables con el costo de las multas por no cumplir la cuota.'
    }
  ];

  return (
    <section
      id="features"
      className="py-20 md:py-32 bg-gray-50 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Un ecosistema completo para inclusión laboral real
          </h2>
          <p className="text-xl text-gray-600">
            Herramientas diseñadas para que empresas y personas en situación de discapacidad
            se encuentren, se adapten y crezcan juntas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
            >
              <Card className="h-full bg-white border-2 border-gray-100 hover:border-[#1E4EEC]/60 hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="relative">
                    <div className="w-14 h-14 bg-[#1E4EEC] rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:bg-[#34C759] transition-all duration-300">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900 mb-3 group-hover:text-[#1E4EEC] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}