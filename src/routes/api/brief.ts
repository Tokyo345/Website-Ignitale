import { createFileRoute } from '@tanstack/react-router'
import { handleBrief } from '~/features/contact/contact.server'

// The one dynamic endpoint (PRD 4.1): the brief form posts FormData here (system.js, data-endpoint).
export const Route = createFileRoute('/api/brief')({
  server: {
    handlers: {
      POST: ({ request }) => handleBrief(request),
    },
  },
})
