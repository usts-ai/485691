import { motion } from 'framer-motion';

export default function Newsletter() {
  return (
    <section className="py-16 sm:py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E60023]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 sm:p-14 border border-white/10"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="inline-block text-4xl mb-6"
          >
            ✉
          </motion.div>
          <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
            Restez informé des nouveautés
          </h2>
          <p className="text-white/50 text-sm sm:text-base mb-8 max-w-md mx-auto">
            Inscrivez-vous à notre newsletter et bénéficiez de 10% sur votre première commande
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#E60023] transition-colors"
              readOnly
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-bold rounded-full text-sm whitespace-nowrap"
            >
              S&apos;inscrire
            </motion.button>
          </div>

          <p className="text-white/30 text-xs mt-4">
            En vous inscrivant, vous acceptez notre politique de confidentialité
          </p>
        </motion.div>
      </div>
    </section>
  );
}
