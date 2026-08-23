import type { SVGProps } from 'react'

export const PyTorchIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
    {...props}
  >
    <rect x='1' y='1' width='22' height='22' rx='5' fill='#EE4C2C' />
    <text
      x='12'
      y='15.5'
      textAnchor='middle'
      fontSize='9'
      fontWeight='700'
      fill='#ffffff'
      fontFamily='ui-monospace, SFMono-Regular, Menlo, monospace'
    >
      Pt
    </text>
  </svg>
)
