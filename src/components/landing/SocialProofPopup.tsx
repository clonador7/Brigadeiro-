"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

const purchaseData = [
  { name: 'Fernanda S.', city: 'São Paulo, SP', time: 'há 12 segundos', method: 'PIX', icon: <Image src="https://i.imgur.com/2ViWysA.png" width={24} height={24} alt="Pix Icon" /> },
  { name: 'Juliana A.', city: 'Rio de Janeiro, RJ', time: 'há 35 segundos', method: 'Cartão de Crédito', icon: <CreditCard className="w-5 h-5 text-blue-500" /> },
  { name: 'Camila R.', city: 'Belo Horizonte, MG', time: 'há 1 minuto', method: 'PIX', icon: <Image src="https://i.imgur.com/2ViWysA.png" width={24} height={24} alt="Pix Icon" /> },
  { name: 'Mariana P.', city: 'Curitiba, PR', time: 'há 2 minutos', method: 'Cartão de Crédito', icon: <CreditCard className="w-5 h-5 text-blue-500" /> },
  { name: 'Beatriz L.', city: 'Salvador, BA', time: 'há 3 minutos', method: 'PIX', icon: <Image src="https://i.imgur.com/2ViWysA.png" width={24} height={24} alt="Pix Icon" /> },
  { name: 'Larissa M.', city: 'Fortaleza, CE', time: 'há 4 minutos', method: 'Boleto', icon: <Image src="https://i.imgur.com/xAcB4E7.png" width={24} height={24} alt="Boleto Icon" /> },
  { name: 'Ana C.', city: 'Porto Alegre, RS', time: 'há 5 minutos', method: 'Cartão de Crédito', icon: <CreditCard className="w-5 h-5 text-blue-500" /> },
];

export function SocialProofPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Start showing popup after an initial delay
    const initialTimeout = setTimeout(() => {
        setIsVisible(true);

        // Hide it after 7 seconds
        setTimeout(() => {
            setIsVisible(false);
            setCurrentIndex((prevIndex) => (prevIndex + 1) % purchaseData.length);
        }, 7000);

        // Then set the interval for subsequent popups
        const showInterval = setInterval(() => {
          setIsVisible(true);
          setTimeout(() => {
            setIsVisible(false);
            setCurrentIndex((prevIndex) => (prevIndex + 1) % purchaseData.length);
          }, 7000); // Popup stays visible for 7 seconds
        }, 15000); // Popup appears every 15 seconds

        return () => clearInterval(showInterval);

    }, 5000); // Initial delay of 5 seconds


    return () => clearTimeout(initialTimeout);
  }, []);
  
  const currentPurchase = purchaseData[currentIndex];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100, transition: { duration: 0.5 } }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="fixed bottom-4 left-4 z-50 md:bottom-5 md:left-5"
        >
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-3 max-w-[calc(100vw-2rem)] flex items-start gap-3 md:p-4 md:gap-4 md:max-w-sm">
            <div className="bg-primary/10 text-primary p-2 md:p-3 rounded-full">
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="text-xs md:text-sm">
                <p>
                    <span className="font-bold text-primary">{currentPurchase.name}</span> de {currentPurchase.city} acabou de comprar.
                </p>
                <div className="flex items-center gap-2 text-gray-500 mt-1">
                    <div className="w-4 h-4 md:w-auto md:h-auto">{currentPurchase.icon}</div>
                    <span className="font-medium text-[10px] md:text-xs">{currentPurchase.method}</span>
                    <span className="text-gray-400 text-xs">•</span>
                    <span className="text-[10px] md:text-xs">{currentPurchase.time}</span>
                </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
