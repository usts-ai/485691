import { motion } from 'framer-motion';

const stats = [
  { value: '50K+', label: 'Clients satisfaits' },
  { value: '2K+', label: 'Produits disponibles' },
  { value: '98%', label: 'Avis positifs' },
  { value: '24h', label: 'Livraison express' },
];

export default function StatsBanner() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <motion.p
                className="text-3xl sm:text-5xl font-black text-white"
                whileInView={{ scale: [0.5, 1.1, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                {stat.value}
              </motion.p>
              <p className="text-white/80 text-xs sm:text-sm font-medium mt-2 tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
