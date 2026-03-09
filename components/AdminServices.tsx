import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Copy, LayoutGrid, List as ListIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  desc: string;
  price?: number;
}

const defaultServices: Service[] = [
  { id: '1', title: 'Señalización Corporativa', desc: 'Letreros 3D, tótems, cajas de luz y señalética interna.' },
  { id: '2', title: 'Impresión Gran Formato', desc: 'Vallas, banners, vinilos adhesivos y microperforados.' },
  { id: '3', title: 'Rotulación de Vehículos', desc: 'Car wrapping total o parcial con vinilos de alta durabilidad.' },
  { id: '4', title: 'Material Promocional', desc: 'Tazas, gorras, bolígrafos y artículos personalizados.' },
];

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('raynold_services');
    if (saved) {
      setServices(JSON.parse(saved));
    } else {
      setServices(defaultServices);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('raynold_services', JSON.stringify(services));
  }, [services]);

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este servicio?')) {
      setServices(services.filter(s => s.id !== id));
    }
  };

  const handleDuplicate = (service: Service) => {
    const newId = Math.random().toString(36).substr(2, 9);
    setServices([...services, { ...service, id: newId, title: `${service.title} (Copia)` }]);
  };

  const handleOpenModal = (service?: Service) => {
    if (service) {
      setEditingService(service);
    } else {
      setEditingService({
        id: Math.random().toString(36).substr(2, 9),
        title: '',
        desc: '',
        price: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    const exists = services.find(s => s.id === editingService.id);
    if (exists) {
      setServices(services.map(s => s.id === editingService.id ? editingService : s));
    } else {
      setServices([...services, editingService]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 md:p-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-futuristic font-bold text-white mb-2">Servicios</h1>
          <p className="text-gray-400">Gestiona los servicios que ofrece la empresa.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-[#0A0A0A] border border-white/10 rounded-lg p-1">
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              title="Vista de Lista"
            >
              <ListIcon size={18} />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              title="Vista de Cuadrícula"
            >
              <LayoutGrid size={18} />
            </button>
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="px-6 py-3 btn-animated font-bold rounded-lg flex items-center gap-2"
          >
            <Plus size={18} />
            Añadir Servicio
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-gray-400">
                  <th className="p-4 font-bold">Servicio</th>
                  <th className="p-4 font-bold">Descripción Corta</th>
                  <th className="p-4 font-bold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-bold text-white">{service.title}</td>
                    <td className="p-4 text-gray-400 text-sm">{service.desc}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleDuplicate(service)}
                          className="p-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/40 transition-colors" 
                          title="Duplicar"
                        >
                          <Copy size={16} />
                        </button>
                        <button 
                          onClick={() => handleOpenModal(service)}
                          className="p-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/40 transition-colors" 
                          title="Editar"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(service.id)}
                          className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/40 transition-colors" 
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {services.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-gray-500">
                      No hay servicios registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors relative group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleDuplicate(service)}
                  className="p-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/40 transition-colors" 
                  title="Duplicar"
                >
                  <Copy size={16} />
                </button>
                <button 
                  onClick={() => handleOpenModal(service)}
                  className="p-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/40 transition-colors" 
                  title="Editar"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(service.id)}
                  className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/40 transition-colors" 
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 pr-24">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.desc}</p>
            </div>
          ))}
          {services.length === 0 && (
            <div className="col-span-full p-12 text-center text-gray-500 bg-[#0A0A0A] border border-white/10 rounded-xl">
              No hay servicios registrados.
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && editingService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h3 className="font-bold text-xl text-white">
                {services.find(s => s.id === editingService.id) ? 'Editar Servicio' : 'Nuevo Servicio'}
              </h3>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Título del Servicio</label>
                <input 
                  type="text" 
                  required
                  value={editingService.title}
                  onChange={(e) => setEditingService({...editingService, title: e.target.value})}
                  className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white focus:border-raynold-red focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Descripción</label>
                <textarea 
                  required
                  value={editingService.desc}
                  onChange={(e) => setEditingService({...editingService, desc: e.target.value})}
                  className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white focus:border-raynold-red focus:outline-none h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Precio Base (DOP) - Opcional</label>
                <input 
                  type="number" 
                  min="0"
                  step="0.01"
                  value={editingService.price || ''}
                  onChange={(e) => setEditingService({...editingService, price: parseFloat(e.target.value) || 0})}
                  className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white focus:border-raynold-red focus:outline-none"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)} 
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-raynold-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
