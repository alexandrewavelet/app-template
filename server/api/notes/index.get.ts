// EXAMPLE route — thin: validate, authenticate, call one use case.
import { z } from 'zod'
import { requireUser } from '../../shared/http/auth'
import { defineApiHandler } from '../../shared/http/define-api-handler'
import { getValidatedQueryParams } from '../../shared/http/validation'
import { useCases } from '../../shared/container'

const querySchema = z.object({
  limit: z.coerce.number().int().optional(),
  offset: z.coerce.number().int().optional(),
})

export default defineApiHandler(async (event) => {
  const user = await requireUser(event)
  const page = getValidatedQueryParams(event, querySchema)
  const { listNotes } = await useCases(event)
  return listNotes({ ownerId: user.id, page })
})
