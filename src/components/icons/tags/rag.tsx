import type { SVGProps } from 'react'

export const RAGIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
    {...props}
  >
    <rect x='1' y='1' width='22' height='22' rx='5' fill='#2563EB' />
    <text
      x='12'
      y='15'
      textAnchor='middle'
      fontSize='7'
      fontWeight='700'
      fill='#ffffff'
      fontFamily='ui-monospace, SFMono-Regular, Menlo, monospace'
    >
      RAG
    </text>
  </svg>
)
