import type { H3Event } from 'h3'
import { serverSupabaseUser } from '#supabase/server'
import { UnauthorizedError } from '../kernel/errors'

export interface CurrentUser {
  id: string
}

/** Returns the signed-in user or throws a 401. Call it first in every protected route. */
export async function requireUser(event: H3Event): Promise<CurrentUser> {
  const claims = await serverSupabaseUser(event)
  if (!claims?.sub) throw new UnauthorizedError('Vous devez être connecté.')
  return { id: claims.sub }
}
