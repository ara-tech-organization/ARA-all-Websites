const SIZES = {
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
}

export default function Container({ as: Tag = 'div', size = '6xl', className = '', children }) {
  const maxWidth = SIZES[size] ?? SIZES['6xl']
  return <Tag className={`mx-auto w-full ${maxWidth} px-6 lg:px-8 ${className}`}>{children}</Tag>
}
