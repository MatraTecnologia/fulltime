import { safeHref } from '@/lib/url'

// Links externos do ecossistema Full Time (configuráveis via env PUBLIC_*).
export const GAMES_URL =
  safeHref(import.meta.env.PUBLIC_GAMES_URL || 'https://fulltime-game.zyazgb.easypanel.host/') ?? '#'
export const CONECTA_URL =
  safeHref(import.meta.env.PUBLIC_CONECTA_URL || 'https://fulltime-conecta.zyazgb.easypanel.host/') ?? '#'
