import { cn } from '@/lib/utils'

const base =
  'w-full rounded-sm border-2 border-current/30 bg-transparent px-4 py-3 text-base outline-none transition-colors placeholder:opacity-50 focus:border-current'

export function Field({
  label,
  name,
  error,
  type = 'text',
  required,
  placeholder,
  autoComplete,
  className,
}: {
  label: string
  name: string
  error?: string
  type?: string
  required?: boolean
  placeholder?: string
  autoComplete?: string
  className?: string
}) {
  const id = `f-${name}`
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(base, error && 'border-destructive')}
      />
      {error ? (
        <p id={`${id}-err`} className="text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function SelectField({
  label,
  name,
  options,
  error,
  required,
  className,
}: {
  label: string
  name: string
  options: string[]
  error?: string
  required?: boolean
  className?: string
}) {
  const id = `f-${name}`
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(base, 'appearance-none [&>option]:bg-card [&>option]:text-card-foreground', error && 'border-destructive')}
      >
        <option value="" disabled>
          Choose one…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-err`} className="text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function TextArea({
  label,
  name,
  error,
  required,
  placeholder,
  className,
}: {
  label: string
  name: string
  error?: string
  required?: boolean
  placeholder?: string
  className?: string
}) {
  const id = `f-${name}`
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <textarea
        id={id}
        name={name}
        rows={5}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(base, 'resize-y', error && 'border-destructive')}
      />
      {error ? (
        <p id={`${id}-err`} className="text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function Honeypot() {
  return (
    <div className="sr-only" aria-hidden>
      <label htmlFor="company_website">Leave this empty</label>
      <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}
