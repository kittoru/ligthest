import { forwardRef, ReactNode } from 'react'
import { Colors, TypographyObj, Variants, Weight } from './types'
import { defaultVariantMapping } from './constants'
import { twMerge } from 'tailwind-merge'
import { typography } from './primitives'

interface TypographyProps {
  children: ReactNode | string
  paragraph?: boolean
  color?: Colors
  variant?: Variants
  weight?: Weight
  className?: string
}

export const Typography = forwardRef<'p', TypographyProps>((props, ref) => {
  const {
    paragraph,
    color,
    variant = 'body',
    weight,
    className,
    children,
    ...restProps
  } = props

  const Component: any =
    (paragraph ? 'p' : defaultVariantMapping[variant]) || 'span'

  const typographyProps: Pick<TypographyObj, 'color' | 'size' | 'weight'> = {
    color,
    weight,
    size: variant,
  }
  return (
    <Component
      ref={ref}
      className={twMerge(typography(typographyProps), className)}
      {...restProps}
    >
      {children}
    </Component>
  )
})
