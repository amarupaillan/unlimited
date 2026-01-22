import { motion } from 'motion/react';
import {
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { LogoWithTagline } from './Logo';

export function Footer() {
  const footerLinks = {
    platform: [
      { name: 'Cómo funciona', href: '#how' },
      { name: 'Match 3D', href: '#match' },
      { name: 'Digital Passport', href: '#passport' },
      { name: 'Demo en vivo', href: '#demo' }
    ],
    companies: [
      { name: 'Para empresas', href: '#business' },
      { name: 'Cumplimiento Ley 21.015', href: '#law' },
      { name: 'Cálculo de cuota', href: '#quota' },
      { name: 'Ajustes razonables', href: '#ergonomic' }
    ],
    candidates: [
      { name: 'Para candidatos', href: '#candidates' },
      { name: 'Entrenador ERBIL', href: '#erbil' },
      { name: 'Digital Passport', href: '#passport' },
      { name: 'Oportunidades laborales', href: '#jobs' }
    ],
    legal: [
      { name: 'Privacidad', href: '#' },
      { name: 'Términos de uso', href: '#' },
      { name: 'Accesibilidad', href: '#' },
      { name: 'Cookies', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: FaLinkedinIn, href: '#' },
    { icon: FaInstagram, href: '#' },
    { icon: FaTwitter, href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mb-4"
            >
              <div className="[&_span]:!text-white [&_.text-gray-500]:!text-gray-400">
                <LogoWithTagline />
              </div>
            </motion.div>

            <p className="text-sm mb-6 text-gray-400 leading-relaxed">
              Conectamos empresas y talento en situación de discapacidad mediante IA,
              compatibilidad ergonómica y cumplimiento automático de la Ley 21.015.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-10 h-10 bg-gray-800 hover:bg-[#1E4EEC] rounded-lg flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4 text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-white mb-4">Plataforma</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.platform.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-[#34C759] transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Companies */}
          <div>
            <h3 className="text-white mb-4">Empresas</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.companies.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-[#34C759] transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Candidates */}
          <div>
            <h3 className="text-white mb-4">Candidatos</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.candidates.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-[#34C759] transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-[#34C759] transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#1E4EEC] rounded-lg flex items-center justify-center flex-shrink-0">
                <FaEnvelope className="w-4 h-4 text-white" />
              </div>
              <span>contacto@unlimitedtalent.cl</span>
            </motion.div>

            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#1E4EEC] rounded-lg flex items-center justify-center flex-shrink-0">
                <FaPhone className="w-4 h-4 text-white" />
              </div>
              <span>+56 9 0000 0000</span>
            </motion.div>

            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#1E4EEC] rounded-lg flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="w-4 h-4 text-white" />
              </div>
              <span>Santiago, Chile</span>
            </motion.div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Unlimited Talent. Todos los derechos reservados. Hecho con 🤍 para la inclusion.
          </p>
        </div>
      </div>
    </footer>
  );
}