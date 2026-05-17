import { typography } from './primitives'

export type TypographyObj = NonNullable<Parameters<typeof typography>[0]>

export type Variants = TypographyObj['size']
export type Colors = TypographyObj['color']
export type Weight = TypographyObj['weight']
