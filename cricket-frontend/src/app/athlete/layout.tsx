'use client'

import { useAuth, withAuth } from '@/contexts/AuthContext'

function AthleteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

// Protect all athlete routes - only athletes can access
export default withAuth(AthleteLayout, ['athlete'])
