export function Card({
  children,
  className = '',
  hoverable = false,
  padding = 'p-6',
  as: Tag = 'div',
  ...props
}) {
  return (
    <Tag
      className={`rounded-3xl border border-brand-brown/10 bg-white shadow-soft ${
        hoverable
          ? 'transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift'
          : ''
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
