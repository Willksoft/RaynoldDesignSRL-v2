import React from 'react';
import { Save, Image as ImageIcon } from 'lucide-react';

const AdminHero = () => {
  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-futuristic font-bold text-white mb-2">Editar Inicio (Hero)</h1>
        <p className="text-gray-400">Modifica el texto principal y el fondo de la pantalla de inicio.</p>
      </div>
      
      <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 max-w-3xl">
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Título Principal</label>
            <input 
              type="text" 
              defaultValue="REDEFINIENDO EL DISEÑO"
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-raynold-red focus:outline-none transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Subtítulo</label>
            <textarea 
              rows={3}
              defaultValue="Soluciones visuales de alto impacto. Desde señalización corporativa hasta rotulación de vehículos y material promocional."
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-raynold-red focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">URL del Video de Fondo (MP4)</label>
            <div className="flex gap-3">
              <input 
                type="url" 
                defaultValue="https://player.vimeo.com/external/477289569.sd.mp4?s=111f98d74b1244f61f431e04740b2e11a3107d37&profile_id=164&oauth2_token_id=57447761"
                className="flex-1 bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-raynold-red focus:outline-none transition-colors"
              />
              <button type="button" className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2">
                <ImageIcon size={18} />
                <span className="hidden sm:inline">Previsualizar</span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button type="button" className="px-6 py-3 btn-animated font-bold rounded-lg flex items-center gap-2">
              <Save size={18} />
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminHero;
