export interface Category {
  id: string
  name: string
  slug: string
  icon: string
}

export const categories: Category[] = [
  { id: '1', name: 'Ahorro', slug: 'ahorro', icon: 'ahorro' },
  { id: '2', name: 'Comida', slug: 'comida', icon: 'comida' },
  { id: '3', name: 'Casa', slug: 'casa', icon: '/casa' },
  { id: '4', name: 'Gastos Varios', slug: 'gastos', icon: 'gastos' },
  { id: '5', name: 'Ocio', slug: 'ocio', icon: 'ocio' },
  { id: '6', name: 'Salud', slug: 'salud', icon: 'salud' },
  { id: '7', name: 'Suscripciones', slug: 'suscripciones', icon: 'suscripciones' },
]