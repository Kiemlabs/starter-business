import type { LoadContext } from 'kiem/types'
import { pieces } from '../../pieces'

export function paths() {
  return pieces.map(({ slug }) => ({ slug }))
}

export function load({ params }: LoadContext) {
  const piece = pieces.find(item => item.slug === params.slug)
  if (!piece) throw new Error('Unknown piece')
  return { canonical: 'https://maat.example' + piece.url, piece }
}
