'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { User } from '@supabase/supabase-js'

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">QR Stats</h1>
        <p className="text-xl text-muted-foreground">
          Track and analyze your QR code statistics
        </p>
        
        {user ? (
          <div className="space-y-4">
            <p>Welcome, {user.email}!</p>
            <Button onClick={handleLogout}>Logout</Button>
          </div>
        ) : (
          <div className="space-x-4">
            <Button onClick={() => router.push('/login')}>Login</Button>
            <Button variant="outline" onClick={() => router.push('/signup')}>
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}
