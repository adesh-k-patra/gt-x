import { forwardRef, FormHTMLAttributes, ReactNode, useId } from 'react';
import { cn } from '@/lib/utils';
import { useAriaAttributes, useScreenReader } from '@/hooks/use-accessibility';
import VisuallyHidden from './VisuallyHidden';
import LiveRegion from './LiveRegion';

/**
 * Accessible Form Components
 * Provides WCAG 2.2 AA compliant form elements with proper labeling,
 * error handling, and keyboard navigation
 */

interface AccessibleFormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: ReactNode;
  errorSummaryId?: string;
  hasErrors?: boolean;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const AccessibleForm = forwardRef<HTMLFormElement, AccessibleFormProps>(
  ({
    children,
    errorSummaryId,
    hasErrors = false,
    className,
    onSubmit,
    ...props
  }, ref) => {
    const formId = useId();
    const { announce } = useScreenReader();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      if (hasErrors) {
        e.preventDefault();
        announce('Form has errors. Please review and correct them.', 'assertive');
        
        // Focus first error field
        const firstError = e.currentTarget.querySelector('[aria-invalid="true"]') as HTMLElement;
        if (firstError) {
          firstError.focus();
        }
      }
      
      onSubmit?.(e);
    };

    return (
      <form
        ref={ref}
        id={formId}
        className={cn('space-y-6', className)}
        noValidate
        aria-describedby={hasErrors && errorSummaryId ? errorSummaryId : undefined}
        onSubmit={handleSubmit}
        data-testid="accessible-form"
        {...props}
      >
        {children}
      </form>
    );
  }
);

AccessibleForm.displayName = 'AccessibleForm';

// Form Field Container
interface FormFieldProps {
  children: ReactNode;
  error?: string;
  required?: boolean;
  className?: string;
}

export function FormField({ children, error, required, className }: FormFieldProps) {
  return (
    <div className={cn('form-field', error && 'has-error', className)}>
      {children}
      {error && (
        <div className="mt-1 text-sm text-destructive" role="alert">
          <span aria-live="polite">{error}</span>
        </div>
      )}
    </div>
  );
}

// Accessible Input
interface AccessibleInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helpText?: string;
  showLabel?: boolean;
}

export const AccessibleInput = forwardRef<HTMLInputElement, AccessibleInputProps>(
  ({
    label,
    error,
    helpText,
    showLabel = true,
    required,
    className,
    id,
    ...props
  }, ref) => {
    const inputId = useId();
    const finalId = id || inputId;
    const errorId = `${finalId}-error`;
    const helpId = `${finalId}-help`;
    
    const describedBy = [
      error && errorId,
      helpText && helpId
    ].filter(Boolean).join(' ');

    return (
      <FormField error={error}>
        <label
          htmlFor={finalId}
          className={cn(
            'block text-sm font-medium mb-2',
            !showLabel && 'sr-only'
          )}
        >
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-label="required">
              *
            </span>
          )}
        </label>
        
        {helpText && (
          <div id={helpId} className="text-sm text-muted-foreground mb-2">
            {helpText}
          </div>
        )}
        
        <input
          ref={ref}
          id={finalId}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2',
            'text-sm ring-offset-background file:border-0 file:bg-transparent',
            'file:text-sm file:font-medium placeholder:text-muted-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-required={required}
          required={required}
          data-testid={`input-${finalId}`}
          {...props}
        />
        
        {error && (
          <div id={errorId} className="sr-only">
            {error}
          </div>
        )}
      </FormField>
    );
  }
);

AccessibleInput.displayName = 'AccessibleInput';

// Accessible Textarea
interface AccessibleTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helpText?: string;
  showLabel?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
}

export const AccessibleTextarea = forwardRef<HTMLTextAreaElement, AccessibleTextareaProps>(
  ({
    label,
    error,
    helpText,
    showLabel = true,
    maxLength,
    showCharCount = false,
    required,
    className,
    id,
    value,
    ...props
  }, ref) => {
    const textareaId = useId();
    const finalId = id || textareaId;
    const errorId = `${finalId}-error`;
    const helpId = `${finalId}-help`;
    const charCountId = `${finalId}-char-count`;
    
    const currentLength = typeof value === 'string' ? value.length : 0;
    const remaining = maxLength ? maxLength - currentLength : null;
    
    const describedBy = [
      error && errorId,
      helpText && helpId,
      showCharCount && maxLength && charCountId
    ].filter(Boolean).join(' ');

    return (
      <FormField error={error}>
        <label
          htmlFor={finalId}
          className={cn(
            'block text-sm font-medium mb-2',
            !showLabel && 'sr-only'
          )}
        >
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-label="required">
              *
            </span>
          )}
        </label>
        
        {helpText && (
          <div id={helpId} className="text-sm text-muted-foreground mb-2">
            {helpText}
          </div>
        )}
        
        <textarea
          ref={ref}
          id={finalId}
          className={cn(
            'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2',
            'text-sm ring-offset-background placeholder:text-muted-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            'resize-vertical',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-required={required}
          required={required}
          maxLength={maxLength}
          value={value}
          data-testid={`textarea-${finalId}`}
          {...props}
        />
        
        {showCharCount && maxLength && (
          <div 
            id={charCountId}
            className="text-xs text-muted-foreground mt-1 text-right"
            aria-live="polite"
          >
            {remaining !== null && (
              <span className={remaining < 20 ? 'text-warning' : remaining < 0 ? 'text-destructive' : ''}>
                {remaining} characters remaining
              </span>
            )}
          </div>
        )}
        
        {error && (
          <div id={errorId} className="sr-only">
            {error}
          </div>
        )}
      </FormField>
    );
  }
);

AccessibleTextarea.displayName = 'AccessibleTextarea';

// Accessible Select
interface AccessibleSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  helpText?: string;
  showLabel?: boolean;
  placeholder?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

export const AccessibleSelect = forwardRef<HTMLSelectElement, AccessibleSelectProps>(
  ({
    label,
    error,
    helpText,
    showLabel = true,
    placeholder,
    options,
    required,
    className,
    id,
    ...props
  }, ref) => {
    const selectId = useId();
    const finalId = id || selectId;
    const errorId = `${finalId}-error`;
    const helpId = `${finalId}-help`;
    
    const describedBy = [
      error && errorId,
      helpText && helpId
    ].filter(Boolean).join(' ');

    return (
      <FormField error={error}>
        <label
          htmlFor={finalId}
          className={cn(
            'block text-sm font-medium mb-2',
            !showLabel && 'sr-only'
          )}
        >
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-label="required">
              *
            </span>
          )}
        </label>
        
        {helpText && (
          <div id={helpId} className="text-sm text-muted-foreground mb-2">
            {helpText}
          </div>
        )}
        
        <select
          ref={ref}
          id={finalId}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2',
            'text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2',
            'focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed',
            'disabled:opacity-50 [&>option]:bg-background',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-required={required}
          required={required}
          data-testid={`select-${finalId}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value} 
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        {error && (
          <div id={errorId} className="sr-only">
            {error}
          </div>
        )}
      </FormField>
    );
  }
);

AccessibleSelect.displayName = 'AccessibleSelect';

// Form Error Summary
interface ErrorSummaryProps {
  errors: Array<{ field: string; message: string; id?: string }>;
  title?: string;
  id?: string;
}

export function ErrorSummary({ errors, title = 'Please correct the following errors:', id }: ErrorSummaryProps) {
  const summaryId = useId();
  const finalId = id || summaryId;

  if (errors.length === 0) return null;

  return (
    <div
      id={finalId}
      role="alert"
      aria-labelledby={`${finalId}-title`}
      className="rounded-md border border-destructive bg-destructive/10 p-4 mb-6"
      data-testid="error-summary"
    >
      <h2 
        id={`${finalId}-title`}
        className="text-sm font-medium text-destructive mb-2"
      >
        {title}
      </h2>
      <ul className="list-disc list-inside space-y-1 text-sm text-destructive">
        {errors.map((error, index) => (
          <li key={index}>
            {error.id ? (
              <button
                type="button"
                className="underline hover:no-underline focus:ring-2 focus:ring-ring rounded"
                onClick={() => {
                  const field = document.getElementById(error.id!);
                  if (field) {
                    field.focus();
                    field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
              >
                {error.message}
              </button>
            ) : (
              error.message
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}