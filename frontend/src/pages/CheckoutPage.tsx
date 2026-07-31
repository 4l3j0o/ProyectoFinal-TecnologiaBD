import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { createCliente, createPedido } from '@/services/api';
import { CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export const CheckoutPage: React.FC = () => {
  const { items, totalPrecio, clearCart } = useCart();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [pedidoCompletado, setPedidoCompletado] = useState<any>(null);

  if (items.length === 0 && !pedidoCompletado) {
    return (
      <div className="pt-36 pb-24 max-w-md mx-auto px-4 text-center space-y-4">
        <h2 className="font-andean text-2xl text-white">No hay items para procesar</h2>
        <p className="text-xs text-amber-200/50">Añade platos al pedido antes de realizar el checkout.</p>
        <Link
          to="/menu"
          className="inline-block text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-dark-900 font-bold"
        >
          Ir al Menú
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim()) {
      toast.error('Por favor ingresa tu nombre y correo electrónico.');
      return;
    }

    setLoading(true);

    try {

      const cliente = await createCliente({ nombre: nombre.trim(), email: email.trim() });

      const detallesPayload = items.map(item => ({
        platoId: item.type === 'plato' ? item.itemId : undefined,
        vinoId: item.type === 'vino' ? item.itemId : undefined,
        cantidad: item.cantidad,
      }));

      const pedido = await createPedido({
        clienteId: cliente.id,
        detalles: detallesPayload,
      });

      setPedidoCompletado(pedido);
      clearCart();
      toast.success('¡Pedido registrado con éxito!');
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'Error al procesar el pedido. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (pedidoCompletado) {
    return (
      <div className="pt-36 pb-24 max-w-2xl mx-auto px-4 sm:px-6 space-y-8 text-center">
        <div className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/40 flex items-center justify-center mx-auto text-gold-400">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <div className="andean-divider w-24 mx-auto" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-bold">Confirmación del Pedido</span>
          <h1 className="font-andean text-3xl sm:text-4xl text-white font-bold">¡Muchas Gracias por tu Pedido!</h1>
          <p className="text-xs sm:text-sm text-amber-100/60 font-light">
            Hemos recibido tu pedido N° <span className="text-white font-bold font-mono">#{pedidoCompletado.id}</span> a nombre de <span className="text-gold-400 font-medium">{pedidoCompletado.clienteNombre}</span>.
          </p>
        </div>

        {}
        <div className="p-6 rounded-2xl bg-dark-800 border border-gold-500/20 text-left space-y-4">
          <h3 className="font-andean text-base text-gold-400 font-bold border-b border-gold-500/10 pb-3">Detalle de la Orden</h3>
          <div className="space-y-2 text-xs text-amber-100/70">
            {pedidoCompletado.detalles.map((d: any, idx: number) => (
              <div key={idx} className="flex justify-between">
                <span>
                  {d.cantidad}x {d.platoNombre || d.vinoNombre}
                </span>
                <span className="font-mono text-gold-400">Bs. {d.subtotal.toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-gold-500/10 pt-3 flex justify-between font-andean text-base font-bold text-white">
              <span>Total Pagado</span>
              <span className="text-gold-400">Bs. {pedidoCompletado.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <Link
          to="/"
          className="inline-block text-xs uppercase tracking-widest px-8 py-4 rounded-full bg-gold-500 text-dark-900 font-bold hover:bg-gold-400 transition-colors shadow-lg"
        >
          Volver al Inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Link
        to="/carrito"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-200/50 hover:text-gold-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver al Carrito</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {}
        <div className="space-y-8">
          <div>
            <div className="andean-divider w-20 mb-2" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-bold">Datos del Cliente</span>
            <h1 className="font-andean text-3xl sm:text-4xl text-white font-bold mt-1">Finalizar Pedido</h1>
            <p className="text-xs text-amber-200/50 font-light mt-2">
              Ingresa tu nombre y correo electrónico para notificar la preparación de tus alimentos.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-dark-800/60 p-6 sm:p-8 rounded-3xl border border-gold-500/20">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-amber-200/70 font-medium block">
                Nombre y Apellidos *
              </label>
              <input
                type="text"
                required
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                placeholder="Ej. Juan Mamani"
                className="w-full px-4 py-3.5 rounded-xl bg-dark-900 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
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
                placeholder="Ej. juan.mamani@email.com"
                className="w-full px-4 py-3.5 rounded-xl bg-dark-900 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            <div className="pt-4 space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl shadow-gold-500/10 disabled:opacity-50"
              >
                {loading ? 'Procesando Pedido...' : `Confirmar y Pagar — Bs. ${totalPrecio.toFixed(2)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-amber-200/50">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Transacción segura · Servidor Sabor Andino</span>
              </div>
            </div>
          </form>
        </div>

        {}
        <div className="p-6 sm:p-8 rounded-3xl bg-dark-800/80 border border-gold-500/20 space-y-6">
          <h3 className="font-andean text-xl text-white font-bold border-b border-gold-500/10 pb-4">
            Resumen de tu Selección
          </h3>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
            {items.map(item => (
              <div key={item.id} className="flex items-center justify-between text-xs text-amber-100/70 py-1">
                <div>
                  <span className="font-medium text-white">{item.nombre}</span>
                  <span className="text-amber-200/40 block">x{item.cantidad}</span>
                </div>
                <span className="font-andean text-gold-400 font-bold">Bs. {(item.precio * item.cantidad).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gold-500/10 pt-4 space-y-2">
            <div className="flex justify-between text-base font-andean text-white font-bold">
              <span>Total General</span>
              <span className="text-gold-400">Bs. {totalPrecio.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
