import Link from 'next/link';

export default function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300 rounded";
  
  const variants = {
    primary: "bg-[var(--color-saffron)] text-white hover:bg-[var(--color-saffron-light)] shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
    secondary: "bg-[var(--color-deep-red)] text-[var(--color-light-cream)] hover:bg-red-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
    outline: "border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-white transform hover:-translate-y-0.5",
    gold: "bg-[var(--color-gold)] text-[var(--color-text-dark)] hover:bg-[var(--color-gold-hover)] shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
  };

  const buttonClasses = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={buttonClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
}
