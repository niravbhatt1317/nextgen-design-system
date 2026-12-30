import { cva } from 'class-variance-authority';
import { forwardRef } from 'react';
import { cn } from '@/utils';
import type { ItemProps } from './Item.types';

/**
 * Item variants using CVA
 */
export const itemVariants = cva(
  [
    'mdt-flex mdt-items-center mdt-gap-space-300',
    'mdt-rounded-md mdt-px-space-300 mdt-py-space-200',
    'mdt-text-size-body-large mdt-font-medium',
    'mdt-transition-colors',
    'focus-visible:mdt-outline-none focus-visible:mdt-ring-2',
    'disabled:mdt-pointer-events-none disabled:mdt-opacity-disabled',
  ],
  {
    variants: {
      variant: {
        default: 'mdt-text-foreground hover:mdt-bg-muted',
        ghost: 'mdt-text-foreground hover:mdt-bg-muted/50',
        active: 'mdt-bg-muted mdt-text-foreground',
        destructive: 'mdt-text-destructive hover:mdt-bg-destructive/10',
      },
      size: {
        sm: 'mdt-gap-space-200 mdt-px-space-200 mdt-py-space-100 mdt-text-size-body-small',
        md: 'mdt-gap-space-300 mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large',
        lg: 'mdt-gap-space-300 mdt-px-space-400 mdt-py-space-300 mdt-text-size-heading-small',
      },
      clickable: {
        true: 'mdt-cursor-pointer',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      clickable: true,
    },
  }
);

/**

 * @deprecated Since 0.7.0. No replacement — compose the row you need.
 *
 * Nothing in this library has ever used it, and the rows that do exist — the
 * dropdown's, the command palette's, the table's — each build their own. A
 * general-purpose row that no specific row is built from is a fifth way to do
 * the thing, not the one way.
 *
 * Item component - a flexible list item for menus, dropdowns, and lists.
 *
 * @example
 * ```tsx
 * <Item>
 *   <UserIcon />
 *   <span>Profile</span>
 * </Item>
 * ```
 */
const Item = forwardRef<HTMLDivElement, ItemProps>(
  (
    {
      className,
      variant,
      size,
      icon,
      label,
      description,
      disabled,
      active,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    // Determine if the item should be interactive
    const hasClickHandler = Boolean(onClick);
    const isNonDefaultVariant = variant !== 'default';
    const isClickable = !disabled && (hasClickHandler || isNonDefaultVariant);

    // Use semantic button when clickable, div otherwise
    if (isClickable) {
      return (
        <button
          ref={ref as React.ForwardedRef<HTMLButtonElement>}
          type="button"
          disabled={disabled}
          className={cn(
            itemVariants({
              variant: active ? 'active' : variant,
              size,
              clickable: true,
            }),
            className
          )}
          onClick={onClick}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {icon && <span className="mdt-flex-shrink-0">{icon}</span>}
          {label || description ? (
            <div className="mdt-flex mdt-flex-1 mdt-flex-col mdt-gap-space-050">
              {label && <span className="mdt-leading-flat">{label}</span>}
              {description && (
                <span className="mdt-text-size-body-small mdt-leading-flat mdt-text-muted-foreground">
                  {description}
                </span>
              )}
            </div>
          ) : (
            <div className="mdt-flex mdt-flex-1 mdt-items-center">{children}</div>
          )}
        </button>
      );
    }

    return (
      <div
        ref={ref}
        aria-disabled={disabled}
        className={cn(
          itemVariants({
            variant: active ? 'active' : variant,
            size,
            clickable: false,
          }),
          className
        )}
        {...props}
      >
        {icon && <span className="mdt-flex-shrink-0">{icon}</span>}
        {label || description ? (
          <div className="mdt-flex mdt-flex-1 mdt-flex-col mdt-gap-space-050">
            {label && <span className="mdt-leading-flat">{label}</span>}
            {description && (
              <span className="mdt-text-size-body-small mdt-leading-flat mdt-text-muted-foreground">
                {description}
              </span>
            )}
          </div>
        ) : (
          <div className="mdt-flex mdt-flex-1 mdt-items-center">{children}</div>
        )}
      </div>
    );
  }
);

Item.displayName = 'Item';

export { Item };
