import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Award, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export const ContactoPage: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      toast.error('Por favor completa todos los campos.');
      return;
    }
    setEnviado(true);
    toast.success('Mensaje enviado. Nos pondremos en contacto a la brevedad.');
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="andean-divider w-24 mx-auto" />
        <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-bold">Reservas & Contacto</span>
        <h1 className="font-andean text-4xl sm:text-5xl text-white font-bold">Ubicación & Reservas</h1>
        <p className="text-xs sm:text-sm text-amber-100/60 font-light">
          Visítanos en el corazón de La Paz o escríbenos para eventos privados, banquetes y reservas familiares.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {}
        <div className="space-y-8">
          <div className="p-8 rounded-3xl bg-dark-800/80 border border-gold-500/20 space-y-6">
            <h2 className="font-andean text-2xl text-white font-bold flex items-center gap-3">
              <Award className="w-6 h-6 text-gold-500" />
              Restaurante Sabor Andino
            </h2>

            <div className="space-y-4 text-xs text-amber-100/70">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block">Dirección</span>
                  <p>Av. 16 de Julio (El Prado) #1420, La Paz, Bolivia</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block">Teléfonos</span>
                  <p>+591 2 244 5678 / +591 715 12345 (WhatsApp)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block">Correo Electrónico</span>
                  <p>contacto@saborandino.bo</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-gold-500/10">
                <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block">Horarios de Atención</span>
                  <p>Lunes a Sábado: 11:30 - 15:30 | 18:30 - 22:30</p>
                  <p>Domingos en Familia: 11:00 - 16:30 (Especialidad: Fricase & Chicharrón)</p>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-dark-800 border border-gold-500/20">
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=80"
              alt="Ubicación La Paz El Prado"
              className="w-full h-full object-cover filter contrast-125 brightness-75"
            />
            <div className="absolute inset-0 bg-dark-900/40 backdrop-blur-[2px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-4 rounded-2xl bg-dark-900/90 border border-gold-500/50 text-center space-y-1 shadow-2xl">
                <MapPin className="w-6 h-6 text-gold-500 mx-auto animate-bounce" />
                <span className="font-andean text-sm font-bold text-white block">Av. 16 de Julio #1420 (El Prado)</span>
                <span className="text-[10px] text-gold-400">La Paz, Bolivia</span>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="p-8 rounded-3xl bg-dark-800/80 border border-gold-500/20 space-y-6">
          <h2 className="font-andean text-2xl text-white font-bold">Envíanos un Mensaje</h2>

          {enviado ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle className="w-12 h-12 text-gold-400 mx-auto" />
              <h3 className="font-andean text-xl text-white">¡Mensaje Recibido!</h3>
              <p className="text-xs text-amber-200/50">
                Nos pondremos en contacto contigo a la brevedad para confirmar tu consulta o reserva.
              </p>
              <button
                onClick={() => setEnviado(false)}
                className="text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-dark-900 font-bold"
              >
                Enviar Otro Mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-amber-200/70 font-medium block">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  placeholder="Ej. María Quispe"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-amber-200/70 font-medium block">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Ej. maria.quispe@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-amber-200/70 font-medium block">
                  Mensaje o Solicitud de Reserva *
                </label>
                <textarea
                  required
                  rows={5}
                  value={mensaje}
                  onChange={e => setMensaje(e.target.value)}
                  placeholder="Indica la fecha deseada, número de personas o solicitudes especiales..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl shadow-gold-500/10"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Mensaje</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
