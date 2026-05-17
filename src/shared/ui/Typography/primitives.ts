import { tv } from 'tailwind-variants'

/**
 * @deprecated
 * Вместо этого использовать компонент Typography
 */
export const typography = tv({
  base: '',
  variants: {
    color: {
      primary: 'text-default-foreground',
      secondary: 'text-secondary',
      gray: 'text-brand-primary-grey',
      default400: 'text-default-400',
      default500: 'text-default-500',
      default600: 'text-default-600',
      default700: 'text-default-700',
      default800: 'text-default-800',
    },
    size: {
      h1: 'font-bold text-4xl md:text-[3.125rem] xl:text-[4rem] leading-[1.2] xl:leading-[1.05]',
      h2: 'font-bold text-[1.75rem] xl:text-[2.625rem] xl:leading-[1.4]',
      h3: 'font-semibold text-xl lg:text-4xl',
      h4: 'text-lg xl:text-xl font-semibold',
      h5: 'text-lg xl:text-xl font-semibold tracking-tight',
      h6: 'text-medium xl:text-lg',
      body: 'text-sm lg:text-medium tracking-[0.03125em]',
      // body2: 'text-sm',
      // cardTitle: 'text-2xl font-semibold leading-7',
      small: 'text-xs',
    },
    weight: {
      extrabold: 'font-extrabold', // 800
      bold: 'font-bold', // 700
      semibold: 'font-semibold', // 600
      medium: 'font-medium', // 500
      normal: 'font-normal', // 400
      light: 'font-light', // 300
      extralight: 'font-extralight', // 200
      thin: 'font-thin', // 100
    },
  },
  defaultVariants: {
    size: 'body',
  },
})
