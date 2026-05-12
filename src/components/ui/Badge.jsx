import React from 'react';
import { cn } from '@utils/cn';

const badgeVariants = {
  default:   'bg-dark-100 text-dark-700 dark:bg-dark-700 dark:text-dark-200',
  primary:   'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
  success:   'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  warning:   'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  danger:    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  accent:    'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300',
  purple:    'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
};

const Badge = ({ children, variant = 'default', dot = false, className = '' }) => (
  <span className={cn(
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold',
    badgeVariants[variant],
    className
  )}>
    {dot && <span className={cn('w-1.5 h-1.5 rounded-full bg-current')} />}
    {children}
  </span>
);

export default Badge;
