import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Award, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      {}
      <div className="absolute top-0 left-0 right-0 h-1 andean-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full border border-gold-500 flex items-center justify-center bg-dark-800">
                <span className="font-andean text-gold-500 text-base font-bold">S</span>
              </div>
              <span className="font-andean text-xl tracking-wider text-white font-bold">Sabor Andino</span>
            </div>
            <p className="text-xs text-amber-100/60 leading-relaxed font-light">
              Gastronomía tradicional boliviana donde la riqueza de nuestras tierras andinas y valles se fusiona con inteligencia artificial.
            </p>
            <div className="flex items-center gap-2 text-xs text-gold-400 pt-2">
              <Award className="w-4 h-4 text-gold-500" />
              <span>Patrimonio Gastronómico Boliviano (2025)</span>
            </div>
          </div>

          {}
          <div>
            <h4 className="font-andean text-sm uppercase tracking-widest text-gold-500 mb-4 font-bold">Navegación</h4>
            <ul className="space-y-2 text-xs text-amber-100/60">
              <li><Link to="/menu" className="hover:text-gold-400 transition-colors">Menú Boliviano</Link></li>
              <li><Link to="/vinos" className="hover:text-gold-400 transition-colors">Cava & Singanis de Tarija</Link></li>
              <li><Link to="/descubrir" className="hover:text-gold-400 transition-colors">Búsqueda Semántica IA</Link></li>
              <li><Link to="/contacto" className="hover:text-gold-400 transition-colors">Ubicación & Reservas</Link></li>
            </ul>
          </div>

          {}
          <div>
            <h4 className="font-andean text-sm uppercase tracking-widest text-gold-500 mb-4 font-bold">Horarios</h4>
            <div className="space-y-2 text-xs text-amber-100/60">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Lunes a Sábado</p>
                  <p>11:30 - 15:30 | 18:30 - 22:30</p>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-white font-medium">Domingos en Familia</p>
                <p>11:00 - 16:30 (Fricase & Chicharrón)</p>
              </div>
            </div>
          </div>

          {}
          <div>
            <h4 className="font-andean text-sm uppercase tracking-widest text-gold-500 mb-4 font-bold">Contacto</h4>
            <ul className="space-y-3 text-xs text-amber-100/60">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                <span>Av. 16 de Julio (El Prado) #1420, La Paz - Bolivia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>+591 2 244 5678 / +591 715 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <span>contacto@saborandino.bo</span>
              </li>
            </ul>
          </div>
        </div>

        {}
        <div className="border-t border-gold-500/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-200/40 gap-4">
          <p>© {new Date().getFullYear()} Sabor Andino · La Paz, Bolivia. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-amber-200 cursor-pointer">Términos & Condiciones</span>
            <div className="flex items-center gap-3 text-amber-200/60">
              <Instagram className="w-4 h-4 hover:text-gold-400 cursor-pointer transition-colors" />
              <Facebook className="w-4 h-4 hover:text-gold-400 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
