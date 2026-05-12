import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useInView } from 'framer-motion';
import { cn } from '@utils/cn';

/**
 * Animated stat counter card
 */
const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  color = 'primary',
  className = '',
}) => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  const colorMap = {
    primary: { bg: 'bg-primary-500', light: 'bg-primary-50 dark:bg-primary-900/20', text: 'text-primary-600 dark:text-primary-400' },
    accent:  { bg: 'bg-accent-500',  light: 'bg-accent-50 dark:bg-accent-900/20',  text: 'text-accent-600 dark:text-accent-400' },
    green:   { bg: 'bg-green-500',   light: 'bg-green-50 dark:bg-green-900/20',   text: 'text-green-600 dark:text-green-400' },
    purple:  { bg: 'bg-purple-500',  light: 'bg-purple-50 dark:bg-purple-900/20',  text: 'text-purple-600 dark:text-purple-400' },
    blue:    { bg: 'bg-blue-500',    light: 'bg-blue-50 dark:bg-blue-900/20',    text: 'text-blue-600 dark:text-blue-400' },
    red:     { bg: 'bg-red-500',     light: 'bg-red-50 dark:bg-red-900/20',     text: 'text-red-600 dark:text-red-400' },
  };

  const c = colorMap[color] || colorMap.primary;

  // Animate number counter
  useEffect(() => {
    if (!isInView) return;
    const numericVal = parseInt(String(value).replace(/\D/g, '')) || 0;
    let start = 0;
    const duration = 1200;
    const step = duration / numericVal;
    const timer = setInterval(() => {
      start += Math.ceil(numericVal / 60);
      if (start >= numericVal) {
        setDisplayValue(numericVal);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, value]);

  const suffix = String(value).replace(/[0-9]/g, '');

  return (
    <motion.div
      ref={ref}
      className={cn(
        'bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-100 dark:border-dark-700 card-hover',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start justify-between">
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', c.light)}>
          <span className={cn('text-xl', c.text)}>{icon}</span>
        </div>
        {trend && (
          <span className={cn(
            'text-xs font-semibold px-2 py-1 rounded-lg',
            trend === 'up' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                           : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
          )}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}
          </span>
        )}
      </div>

      <div className="mt-4">
        <div className="text-3xl font-bold text-dark-900 dark:text-white">
          {isInView ? displayValue.toLocaleString() : '0'}{suffix}
        </div>
        <p className="text-sm font-medium text-dark-600 dark:text-dark-300 mt-1">{title}</p>
        {subtitle && <p className="text-xs text-dark-400 mt-0.5">{subtitle}</p>}
      </div>
    </motion.div>
  );
};

export default StatCard;
