
import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ToolPreviewCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  onClick: () => void;
  iconColor?: string;
}

const ToolPreviewCard: React.FC<ToolPreviewCardProps> = ({ 
  title, 
  description, 
  icon, 
  category, 
  onClick,
  iconColor = 'bg-blue-500'
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="clean-card group cursor-pointer flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-6">
        <div className={`w-12 h-12 ${iconColor} rounded-xl flex items-center justify-center text-white shadow-lg`}>
          {icon}
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowRight className="w-5 h-5 text-blue-500" />
        </div>
      </div>

      <div className="flex-grow">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">
          {category}
        </span>
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-end">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Open Tool</span>
      </div>
    </motion.div>
  );
};

export default ToolPreviewCard;
