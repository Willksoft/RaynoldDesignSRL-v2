import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Rocket, Linkedin, Instagram, Twitter } from 'lucide-react';

const teamMembers = [
  {
    name: "Raynold",
    role: "CEO & Fundador",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    bio: "Visionario de la estética digital y la manufactura avanzada.",
    color: "border-raynold-red"
  },
  {
    name: "Elena V.",
    role: "Directora Creativa",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
    bio: "Experta en transformar conceptos abstractos en identidades visuales.",
    color: "border-raynold-green"
  },
  {
    name: "Marcus D.",
    role: "Jefe de Producción",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
    bio: "Maestro del CNC y la tecnología láser. Si se puede dibujar, él lo fabrica.",
    color: "border-blue-500"
  },
  {
    name: "Sarah L.",
    role: "Lead Designer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
    bio: "Especialista en UI/UX y tendencias gráficas futuristas.",
    color: "border-yellow-500"
  }
];

const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-raynold-red/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-futuristic font-black text-white mb-6"
          >
            NOSOTROS
          </motion.h1>
          <div className="w-32 h-2 bg-gradient-to-r from-raynold-red via-white to-raynold-green mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            En <span className="text-white font-bold">Raynold Design SRL</span>, no solo imprimimos o fabricamos; materializamos ideas. Somos arquitectos de la imagen corporativa del futuro.
          </p>
        </div>

        {/* Content Grid (History) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Equipo trabajando" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6">
                   <h3 className="text-3xl font-futuristic font-bold text-white">Nuestra Historia</h3>
                </div>
             </div>
             {/* Decor */}
             <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-raynold-red rounded-br-3xl"></div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="space-y-6"
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              Fundada con la convicción de que la publicidad debe evolucionar, Raynold Design nació para desafiar lo convencional. Desde nuestros inicios en Santo Domingo, nos hemos dedicado a perfeccionar el arte de la comunicación visual.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Combinamos artesanía tradicional con tecnología de punta, utilizando maquinaria de última generación para cortes láser, impresión UV y fabricación 3D, garantizando acabados que destacan en cualquier entorno.
            </p>
            
            <div className="flex gap-4 pt-4">
               <div className="px-6 py-4 bg-white/5 rounded-xl border border-white/10 text-center">
                 <span className="block text-3xl font-black text-raynold-red font-futuristic">500+</span>
                 <span className="text-xs uppercase tracking-wider text-gray-500">Proyectos</span>
               </div>
               <div className="px-6 py-4 bg-white/5 rounded-xl border border-white/10 text-center">
                 <span className="block text-3xl font-black text-raynold-green font-futuristic">50+</span>
                 <span className="text-xs uppercase tracking-wider text-gray-500">Marcas</span>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
           {[
             { title: 'Innovación', icon: Lightbulb, desc: 'Adoptamos nuevas tecnologías antes que nadie.', color: 'text-yellow-400' },
             { title: 'Precisión', icon: Target, desc: 'Atención obsesiva a cada milímetro y color.', color: 'text-raynold-red' },
             { title: 'Compromiso', icon: Users, desc: 'Tu marca es nuestra prioridad absoluta.', color: 'text-raynold-green' }
           ].map((val, idx) => (
             <motion.div
               key={idx}
               whileHover={{ y: -10 }}
               className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors"
             >
               <val.icon className={`w-10 h-10 mb-6 ${val.color}`} />
               <h3 className="text-xl font-bold font-futuristic text-white mb-3">{val.title}</h3>
               <p className="text-gray-400">{val.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* --- NUEVO SECCIÓN: NUESTRO EQUIPO --- */}
        <div className="mb-24">
          <div className="flex flex-col items-center mb-16">
            <span className="text-raynold-green font-mono text-sm tracking-widest uppercase mb-2">Humanos Detrás del Código</span>
            <h2 className="text-4xl font-futuristic font-black text-white text-center">
              NUESTRO <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">EQUIPO</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className={`relative overflow-hidden rounded-2xl bg-gray-900 border border-white/10 group-hover:${member.color} transition-colors duration-500`}>
                  
                  {/* Image Container */}
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                  </div>

                  {/* Info Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-6">
                    <div className={`w-10 h-1 mb-4 ${member.color.replace('border', 'bg')}`}></div>
                    <h3 className="text-2xl font-bold text-white font-futuristic mb-1">{member.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-bold">{member.role}</p>
                    <p className="text-sm text-gray-500 leading-tight mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                      {member.bio}
                    </p>
                    
                    {/* Socials */}
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <a href="#" className="text-gray-400 hover:text-white"><Linkedin size={16} /></a>
                      <a href="#" className="text-gray-400 hover:text-white"><Twitter size={16} /></a>
                      <a href="#" className="text-gray-400 hover:text-white"><Instagram size={16} /></a>
                    </div>
                  </div>

                  {/* Tech decoration */}
                  <div className="absolute top-4 right-4 flex gap-1">
                    <div className={`w-1 h-1 rounded-full ${member.color.replace('border', 'bg')}`}></div>
                    <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">¿Listo para transformar tu marca?</h2>
          <a 
            href="https://wa.me/18295807411?text=Hola,%20vi%20su%20página%20y%20quiero%20conocer%20más%20sobre%20sus%20servicios." 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-raynold-green text-white font-bold rounded-full hover:bg-green-600 transition-all shadow-[0_0_20px_rgba(0,153,51,0.4)]"
          >
            <Rocket size={20} />
            AGENDAR REUNIÓN
          </a>
        </div>

      </div>
    </div>
  );
};

export default About;