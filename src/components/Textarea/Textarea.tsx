import { cva } from 'class-variance-authority';
import { forwardRef, useId } from 'react';
import { cn } from '@/utils';
import { Icon } from '../Icon';
import { RequiredMark } from '../RequiredMark';
import type { TextareaProps } from './Textarea.types';

/**
 * Textarea variants using Class Variance Authority (CVA)
 * Provides consistent styling with support for multiple sizes and states
 */
export const textareaVariants = cva(
  // Base styles applied to all textareas
  [
    /* THE FIELD (Pranjal, 2026-09-17) - the same box as the Input, grown */
    'mdt-flex mdt-w-full mdt-rounded-lg mdt-border mdt-border-neutral-30',
    /* THE FORM LADDER (Pranjal, 2026-09-17; the value's ink 2026-09-27): what a
     * person typed is READING text - the reading ink at 14/500, the same as a
     * picked Select value - and the placeholder stays faint at 400. The two had
     * been one weight and one ink apart from each other, so a filled field read
     * like an empty one. The weight is set here and undone on the placeholder,
     * because a placeholder inherits it otherwise. */
    'mdt-bg-background mdt-font-medium mdt-text-neutral-130',
    'mdt-transition-[border-color,box-shadow]',
    'placeholder:mdt-font-normal placeholder:mdt-text-faint',
    'hover:mdt-border-primary',
    'focus:mdt-border-primary focus-visible:mdt-outline-none ' +
      'focus:mdt-shadow-[0_0_0_3px_hsl(var(--mdt-primary)/0.08)]',
    'disabled:mdt-cursor-not-allowed disabled:mdt-bg-neutral-10 disabled:mdt-text-faint disabled:hover:mdt-border-neutral-30',
  ],
  {
    variants: {
      /**
       * Size variant of the textarea
       */
      size: {
        /* 14, not 13: the ladder's reading text (2026-09-17). */
        sm: 'mdt-min-h-[80px] mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large',
        md: 'mdt-min-h-[100px] mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large',
        lg: 'mdt-min-h-[120px] mdt-px-space-400 mdt-py-space-300 mdt-text-size-heading-small',
      },
      /**
       * Visual style variant of the textarea
       */
      variant: {
        default: '',
        filled: 'mdt-bg-muted',
      },
      /**
       * Whether the textarea is in an error state
       */
      hasError: {
        true:
          'mdt-border-destructive hover:mdt-border-destructive focus:mdt-border-destructive ' +
          'focus:mdt-shadow-[0_0_0_3px_hsl(var(--mdt-destructive)/0.14)]',
        false: '',
      },
      /**
       * Resize control for the textarea
       */
      resize: {
        none: 'mdt-resize-none',
        vertical: 'mdt-resize-y',
        both: 'mdt-resize',
      },
    },
    defaultVariants: {
      size: 'sm',
      variant: 'default',
      hasError: false,
      resize: 'vertical',
    },
  }
);

/**
 * Textarea component with support for labels, error states, and character counting.
 *
 * @example
 * ```tsx
 * // Basic textarea
 * <Textarea placeholder="Enter your message..." />
 *
 * // With label and error
 * <Textarea
 *   label="Message"
 *   error="Message is required"
 *   placeholder="Enter your message"
 * />
 *
 * // With character count
 * <Textarea
 *   label="Bio"
 *   maxLength={200}
 *   placeholder="Tell us about yourself"
 * />
 * ```
 */
const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      wrapperClassName,
      size,
      variant,
      resize,
      error,
      label,
      helperText,
      locked,
      disabled,
      required,
      id: propId,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const id = propId ?? generatedId;
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;
    const hasError = Boolean(error);
    /* A HELD FIELD (Pranjal, 2026-09-17): disabled, the lock inside at the top right, the text stopping short of it */
    const held = Boolean(locked);

    // Determine aria-describedby value
    let describedBy: string | undefined;
    if (hasError) {
      describedBy = errorId;
    } else if (helperText) {
      describedBy = helperId;
    }

    return (
      <div className={cn('mdt-flex mdt-flex-col mdt-gap-space-150', wrapperClassName)}>
        {label && (
          <label htmlFor={id} className="mdt-text-size-body mdt-font-medium mdt-text-neutral-90">
            {label}
            {/* the asterisk in the danger red, 3 after the label - as the Input and the console draw it (K-Field-05);
             * the textarea's own `required` tells a screen reader, so the mark stays quiet */}
            {required && <RequiredMark announce={false} />}
          </label>
        )}
        <div className="mdt-relative mdt-flex">
          <textarea
            id={id}
            ref={ref}
            className={cn(
              textareaVariants({ size, variant, hasError, resize }),
              /* held: the lock takes the right-hand slot - 34, the same as Input, DateInput and NumberInput */
              held && 'mdt-pr-[34px]',
              className
            )}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            disabled={held || disabled}
            required={required}
            {...props}
          />
          {held && (
            <div className="mdt-absolute mdt-right-3 mdt-top-[9px] mdt-flex mdt-items-center mdt-text-faint">
              <Icon name="lock" size={14} aria-hidden />
            </div>
          )}
        </div>
        {error && (
          <p
            id={errorId}
            className="mdt-flex mdt-items-start mdt-gap-space-150 mdt-text-size-body-small mdt-text-destructive"
            role="alert"
          >
            {/* the alert mark, 12, before the message (K-Field-10) */}
            <Icon
              name="alert-circle"
              size={12}
              className="mdt-mt-space-050 mdt-shrink-0"
              aria-hidden
            />
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className="mdt-text-size-body-small mdt-text-muted-foreground">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea };
