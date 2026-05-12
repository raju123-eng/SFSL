import React, { forwardRef } from 'react';
import { cn } from '@utils/cn';

const Input = forwardRef(({
  label,
  error,
  hint,
  icon,
  iconRight,
  className = '',
  containerClassName = '',
  required,
  ...props
}, ref) => {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label className="text-sm font-medium text-dark-700 dark:text-dark-200">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 dark:text-dark-500">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full rounded-xl border bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-100',
            'placeholder:text-dark-400 dark:placeholder:text-dark-500',
            'border-dark-200 dark:border-dark-700',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            'transition-all duration-200 text-sm',
            'py-2.5',
            icon ? 'pl-10 pr-3' : 'px-3',
            iconRight ? 'pr-10' : '',
            error && 'border-red-500 focus:ring-red-400',
            className
          )}
          {...props}
        />
        {iconRight && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 dark:text-dark-500">
            {iconRight}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-500 flex items-center gap-1">⚠ {error}</p>}
      {hint && !error && <p className="text-xs text-dark-400">{hint}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
