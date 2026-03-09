import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';

const AdminBrands = () => {
  const [brands, setBrands] = useState([
    { id: 1, name: 'Banco Popular', logoUrl: '' },
    { id: 2, name: 'Claro', logoUrl: '' },
    { id: 3, name: 'Presidente', logoUrl: '' },
    { id: 4, name: 'Banreservas', logoUrl: '' },
    { id: 5, name: 'Altice', logoUrl: '' },
    { id: 6, name: 'Nestlé', logoUrl: '' },
    { id: 7, name: 'Coca Cola', logoUrl: '' },
  ]);

  return (
    <div className="p-6 md:p-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-futuristic font-bold text-white mb-2">Marcas / Clientes</h1>
          <p className="text-gray-400">Gestiona los logos de las marcas que confían en nosotros (Carrusel).</p>
        </div>
        <button className="px-6 py-3 btn-animated font-bold rounded-lg flex items-center gap-2">
          <Plus size={18} />
          Añadir Marca
        </button>
      </div>

      <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-gray-400">
                <th className="p-4 font-bold">Logo</th>
                <th className="p-4 font-bold">Nombre de la Marca</th>
                <th className="p-4 font-bold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="w-16 h-16 rounded bg-black flex items-center justify-center border border-white/10 text-gray-500">
                      {brand.logoUrl ? (
                        <img src={brand.logoUrl} alt={brand.name} className="max-w-full max-h-full object-contain p-2" />
                      ) : (
                        <ImageIcon size={24} />
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-bold text-white">{brand.name}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/40 transition-colors" title="Editar">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/40 transition-colors" title="Eliminar">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBrands;
