'use client'

import { useAuth, withAuth } from '@/contexts/AuthContext'

function CoachLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

// Protect all coach routes - only coaches can access
export default withAuth(CoachLayout, ['coach'])
