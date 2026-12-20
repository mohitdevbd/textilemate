
import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCategory } from '../src/lib/CategoryContext';

interface ToolCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  helpContent?: React.ReactNode;
  category?: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, icon, children, helpContent, category: propCategory }) => {
  const [isHelpVisible, setIsHelpVisible] = useState(false);
  const contextCategory = useCategory();
  const category = propCategory || contextCategory;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="clean-card relative p-10 flex flex-col gap-8"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm border border-blue-100">
            {React.cloneElement(icon as React.ReactElement, { className: 'w-8 h-8' })}
          </div>
          <div>
            {category && (
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
                {category}
              </span>
            )}
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
              {title}
            </h3>
          </div>
        </div>
        
        {helpContent && (
          <button
            onClick={() => setIsHelpVisible(!isHelpVisible)}
            className="p-3 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-all border border-transparent hover:border-slate-200"
            aria-label="Toggle help"
          >
            <HelpCircle className="h-6 w-6" />
          </button>
        )}
      </div>

      <div className="flex-grow">
        {children}
      </div>

      <AnimatePresence>
        {isHelpVisible && helpContent && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-8 pt-8 border-t border-slate-100 text-base text-slate-500 leading-relaxed">
              <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" />
                  How to use this tool
                </h4>
                {helpContent}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ToolCard;
