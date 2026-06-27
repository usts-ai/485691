import { motion } from 'framer-motion';

const items = [
  'Livraison express 24h',
  'Paiement sécurisé',
  'Retours gratuits 30 jours',
  'Produits certifiés',
  'Service client 7j/7',
  'Offres exclusives membres',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#E60023] py-3 sm:py-4 overflow-hidden">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        className="flex whitespace-nowrap"
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center mx-6 sm:mx-10">
            <span className="text-white font-semibold text-xs sm:text-sm tracking-wider uppercase">
              {item}
            </span>
            <span className="ml-6 sm:ml-10 w-1.5 h-1.5 rounded-full bg-white/60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
