export function Logo({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const dims = {
    sm: 'h-8 w-8 rounded-lg',
    md: 'h-10 w-10 rounded-xl',
    lg: 'h-14 w-14 rounded-2xl',
    xl: 'h-16 w-16 rounded-2xl',
  };
  return (
    <img
      src="/lifelinkplus-logo.jpeg"
      alt="LifeLinkPlus Logo"
      className={`object-cover shadow-soft ${dims[size]} ${className}`}
    />
  );
}

export function LogoWordmark({ size = 'md', showTagline = false }: { size?: 'sm' | 'md' | 'lg'; showTagline?: boolean }) {
  const textSizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };
  return (
    <div className="flex items-center gap-2">
      <Logo size={size} />
      <div>
        <p className={`font-display font-bold text-slate-800 leading-tight ${textSizes[size]}`}>
          LifeLink<span className="text-teal-600">Plus</span>
        </p>
        {showTagline && <p className="text-[10px] text-slate-400 font-medium leading-tight">Connecting Every Step of Care</p>}
      </div>
    </div>
  );
}
