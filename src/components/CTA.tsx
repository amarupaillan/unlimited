import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion } from 'motion/react';
import { FaRocket, FaCheck } from 'react-icons/fa';
import { Logo } from './Logo';

export function CTA() {
  const benefits = [
    { icon: FaCheck, text: 'Diagnóstico inicial sin costo' },
    { icon: FaCheck, text: 'Simulador de costo vs multa' },
    { icon: FaCheck, text: 'Sin integración técnica para empezar' }
  ];

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden bg-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-[#1E4EEC] rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#34C759] rounded-full blur-3xl opacity-60"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          {/* Logo Icon */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex justify-center mb-8"
          >
            <div className="scale-150">
              <Logo className="[&_span]:!text-white" />
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-6xl mb-6 leading-tight">
            Da el primer paso hacia una inclusión real
          </h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Agenda una demo de Unlimited Talent y descubre cómo cumplir la Ley 21.015 
            mientras conectas con talento en situación de discapacidad de forma segura y rentable.
          </p>

          {/* Email Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto mb-10"
          >
            <Input
              placeholder="tu@email-empresa.com"
              className="h-14 px-6 text-lg rounded-xl border-0 shadow-2xl bg-white text-gray-900"
            />
            <Button
              size="lg"
              className="bg-[#1E4EEC] hover:bg-blue-700 text-white border-0 h-14 px-10 text-lg shadow-2xl hover:scale-105 transition-all rounded-xl"
            >
              <FaRocket className="mr-2" />
              Solicitar demo
            </Button>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="flex items-center gap-2"
              >
                <div className="w-6 h-6 bg-[#34C759] rounded-full flex items-center justify-center">
                  <benefit.icon className="w-3 h-3 text-white" />
                </div>
                <span className="text-gray-300">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 pt-12 border-t border-gray-700"
          >
            <div>
              <div className="text-4xl mb-2 text-white">-72%</div>
              <div className="text-sm text-gray-400">
                Riesgo estimado de multa al usar el simulador
              </div>
            </div>
            <div>
              <div className="text-4xl mb-2 text-white">+3x</div>
              <div className="text-sm text-gray-400">
                Más velocidad para identificar puestos inclusivos
              </div>
            </div>
            <div>
              <div className="text-4xl mb-2 text-white">100%</div>
              <div className="text-sm text-gray-400">
                Transparencia en tu cumplimiento de la Ley 21.015
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}