import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '@shared/lib/utils';

type CardProps = HTMLAttributes<HTMLDivElement>

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-surface-raised border border-line rounded-xl p-6 transition-all hover:border-accent/30',
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
