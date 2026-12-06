'use client';

import { easeInOut, motion, AnimatePresence, easeIn } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';
import { useState } from 'react';
import { geist } from '../../../../public/fonts/fonts';

type ItemProps = {
  item: Props;
  open: number | null;
  onToggle: (id: number) => void;
};

type Props = {
  id: number;
  question: string;
  answer: string;
};

export default function Accordion({ item, open, onToggle }: ItemProps) {
  const [isHover, setIsHover] = useState(false);
  const isOpen = open === item.id;

  return (
    <motion.div
      onClick={() => onToggle(item.id)}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={`flex w-full cursor-pointer flex-col items-center gap-6 overflow-hidden border-b border-dotted border-[#5c5c5c] p-6 px-2 text-[#a0a0a0] md:w-96 md:items-start lg:w-[860px] xl:w-[900px] ${geist.className}`}
      animate={{
        backgroundColor: isOpen ? '#2A2724' : '#181715',
      }}
      whileHover={{
        backgroundColor: '#23211F',
      }}
      transition={{
        duration: 0.4,
        ease: easeInOut,
      }}
    >
      <button className="flex h-full w-full items-center justify-center text-center text-[28px] font-bold text-[#E8E8E3] md:justify-between md:text-left">
        <h2>{item.question}</h2>
        <motion.div
          className="hidden md:flex"
          animate={{
            x: isHover || isOpen ? -10 : 0,
            rotate: isOpen ? 360 : 0,
          }}
          transition={{
            rotate: { duration: 0.8, ease: easeInOut },
            x: {
              duration: 0.1,
              ease: easeIn,
            },
          }}
        >
          <FaPlus size={18} color="#FF643D" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.p
            className="text-center font-[600] text-[#E8E8E3] md:pl-2 md:text-left lg:text-[17px] xl:w-[60%]"
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: 'auto',
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.3,
              ease: easeIn,
            }}
          >
            {item.answer}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
