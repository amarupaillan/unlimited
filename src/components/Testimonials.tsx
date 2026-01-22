import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { FaCheckCircle, FaBalanceScale, FaBolt, FaUsers, FaWheelchair } from 'react-icons/fa';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-gray-50 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Cómo te ayudamos a cumplir la Ley 21.015 (y ganar talento)
          </h2>
          <p className="text-xl text-gray-600">
            Unlimited Talent convierte la inclusión laboral en un proceso claro, medible y
            conectado a tus necesidades reales de contratación.
          </p>
        </motion.div>

        {/* Grid principal: Ley + Dashboard */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          {/* Columna izquierda: explicación de la ley */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white border-2 border-gray-100 shadow-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#1E4EEC] flex items-center justify-center text-white">
                    <FaBalanceScale className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl text-gray-900">
                      ¿Qué exige la Ley 21.015?
                    </h3>
                    <p className="text-sm text-gray-500">
                      Explicación simple para equipos de RRHH, Legal y Dirección.
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 text-gray-700 text-sm md:text-base">
                  <li className="flex gap-2">
                    <FaCheckCircle className="mt-1 text-[#34C759]" />
                    <span>
                      Las empresas de cierto tamaño deben incorporar un porcentaje mínimo
                      de personas en situación de discapacidad o con pensión de invalidez.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <FaCheckCircle className="mt-1 text-[#34C759]" />
                    <span>
                      Si no contratan directamente, deben justificar medidas alternativas y
                      pueden exponerse a <strong>multas</strong>.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <FaCheckCircle className="mt-1 text-[#34C759]" />
                    <span>
                      El desafío real no es solo “cumplir la cuota”, sino hacerlo con
                      puestos bien definidos, adaptados y sostenibles en el tiempo.
                    </span>
                  </li>
                </ul>

                <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-[#1E4EEC]">
                      Unlimited Talent
                    </span>{' '}
                    traduce estos requisitos legales en un dashboard simple: sabes cuántas
                    contrataciones necesitas, qué puestos puedes adaptar y cuánto te costaría
                    no cumplir.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Columna derecha: imágenes del dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Card principal con dashboard de cumplimiento */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#1E4EEC] to-blue-400 rounded-3xl opacity-20 blur-2xl"></div>
              <Card className="relative bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  {/* TODO: reemplaza estas rutas con screenshots reales */}
                  <ImageWithFallback
                    src="/images/dashboard-compliance.png"
                    alt="Dashboard de cumplimiento Ley 21.015"
                    className="w-full h-auto"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Tarjeta flotante: Match 3D */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 left-4 right-4 lg:-right-10 lg:left-auto"
            >
              <Card className="bg-white border border-gray-200 shadow-xl rounded-2xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#1E4EEC] flex items-center justify-center text-white">
                        <FaBolt className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        Match 3D · Candidato #214
                      </span>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700 border border-green-100">
                      Apto recomendado
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Técnico</div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full w-[90%] bg-[#1E4EEC] rounded-full"></div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">90%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Cultural</div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full w-[82%] bg-[#1E4EEC] rounded-full"></div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">82%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Ergonómico</div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full w-[94%] bg-[#34C759] rounded-full"></div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">94%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <FaUsers className="w-3 h-3 text-gray-500" />
                      <span>Área: Atención al cliente</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaWheelchair className="w-3 h-3 text-gray-500" />
                      <span>Ajustes razonables sugeridos</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        {/* Flujo en 3 pasos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {/* Paso 1 */}
          <Card className="bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <div className="text-xs font-semibold text-[#1E4EEC] mb-2">
                Paso 1 · Empresa
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Define tus vacantes y contexto
              </h3>
              <p className="text-sm text-gray-600">
                RRHH registra vacantes, turnos, nivel de ruido, accesos, ascensores y otras
                condiciones del puesto. El sistema calcula cuántas contrataciones necesitas
                para cumplir la ley.
              </p>
            </CardContent>
          </Card>

          {/* Paso 2 */}
          <Card className="bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <div className="text-xs font-semibold text-[#1E4EEC] mb-2">
                Paso 2 · Candidato
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Crea tu Digital Passport
              </h3>
              <p className="text-sm text-gray-600">
                La persona en situación de discapacidad carga su CV, habilidades, condiciones
                de accesibilidad y se prepara con ELVIR, la IA entrevistadora que entrega
                feedback inmediato.
              </p>
            </CardContent>
          </Card>

          {/* Paso 3 */}
          <Card className="bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <div className="text-xs font-semibold text-[#1E4EEC] mb-2">
                Paso 3 · Match 3D
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Te mostramos el match y los ajustes
              </h3>
              <p className="text-sm text-gray-600">
                Unlimited Talent cruza todo: perfil, ergonomía, cultura y requisitos legales.
                Te muestra el nivel de compatibilidad, los ajustes razonables sugeridos y el
                impacto en tu cumplimiento de la ley.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}