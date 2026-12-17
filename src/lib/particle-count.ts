/** How many particles the hero field simulates. Fewer on small or low-core devices. */
export const PARTICLES_DESKTOP = 120_000

export function particleCount() {
  if (typeof window === 'undefined') return PARTICLES_DESKTOP
  const small = window.innerWidth < 768
  const lowEnd = (navigator.hardwareConcurrency || 8) <= 4
  return small || lowEnd ? 50_000 : PARTICLES_DESKTOP
}
