import { motion } from 'framer-motion';
import { categoryImages } from '../data/products';

export default function Categories() {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#FF6F00] text-sm font-bold tracking-widest uppercase">
            Collections
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-3">
            Explorez nos univers
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Des catégories soigneusement sélectionnées pour répondre à tous vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categoryImages.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#produits"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <motion.div
                  className="w-8 h-0.5 bg-[#E60023] mb-3 group-hover:w-16 transition-all duration-500"
                />
                <h3 className="text-white font-bold text-base sm:text-xl">{cat.label}</h3>
                <p className="text-white/60 text-xs sm:text-sm mt-1">
                  {cat.count} produits
                </p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#E60023]/50 rounded-2xl sm:rounded-3xl transition-all duration-500" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
