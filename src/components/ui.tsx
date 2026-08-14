import type { ReactNode } from 'react';

type BadgeColor = 'teal' | 'blue' | 'green' | 'purple' | 'yellow' | 'red' | 'gray';

const badgeColors: Record<BadgeColor, string> = {
  teal: 'bg-teal-50 text-teal-700 ring-teal-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  purple: 'bg-violet-50 text-violet-700 ring-violet-200',
  yellow: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-rose-50 text-rose-700 ring-rose-200',
  gray: 'bg-slate-100 text-slate-600 ring-slate-200',
};

export function Badge({ children, color = 'gray', pulse = false }: { children: ReactNode; color?: BadgeColor; pulse?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${badgeColors[color]}`}>
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="status-active absolute inline-flex h-full w-full rounded-full bg-current" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}

export function Card({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl bg-white shadow-card ring-1 ring-slate-100 ${onClick ? 'cursor-pointer card-lift' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const variants = {
    primary: 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-soft hover:from-teal-600 hover:to-teal-700',
    secondary: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-soft hover:from-blue-600 hover:to-blue-700',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
    outline: 'bg-white text-teal-700 ring-1 ring-inset ring-teal-300 hover:bg-teal-50',
    danger: 'bg-rose-500 text-white hover:bg-rose-600',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Avatar({ initials, color, size = 'md' }: { initials: string; color: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-12 w-12 text-sm',
    lg: 'h-16 w-16 text-lg',
  };
  return (
    <div className={`flex items-center justify-center rounded-full bg-gradient-to-br font-bold text-white shadow-soft ${color} ${sizes[size]}`}>
      {initials}
    </div>
  );
}

export function SectionHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: ReactNode }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2.5">
        {icon && <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">{icon}</div>}
        <div>
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

export function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative z-10 w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl animate-slide-up">
        {title && (
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sticky top-0 bg-white rounded-t-3xl z-10">
            <h3 className="font-bold text-slate-800">{title}</h3>
            <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, body }: { icon?: ReactNode; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {icon && <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">{icon}</div>}
      <p className="font-semibold text-slate-600">{title}</p>
      {body && <p className="mt-1 text-sm text-slate-400 max-w-xs">{body}</p>}
    </div>
  );
}

export function ProgressBar({ value, max, color = 'teal' }: { value: number; max: number; color?: 'teal' | 'blue' }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div
        className={`h-full rounded-full transition-all duration-500 ${color === 'teal' ? 'bg-gradient-to-r from-teal-400 to-teal-600' : 'bg-gradient-to-r from-blue-400 to-blue-600'}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
