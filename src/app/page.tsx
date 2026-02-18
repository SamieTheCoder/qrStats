'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { User } from '@supabase/supabase-js'
import { signOut } from '@/lib/actions/auth'
import Link from 'next/link'
import {
  QrCode,
  ScanLine,
  Plus,
  LogOut,
  BarChart3,
  Activity,
  MousePointerClick,
  ArrowRight,
  Shield,
  Zap,
} from 'lucide-react'

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  // Logged-in: show dashboard
  if (user) {
    return <Dashboard user={user} />
  }

  // Not logged in: show hero
  return <Hero />
}

function Hero() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">QR Stats</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Zap className="h-3.5 w-3.5" />
            Real-time QR code analytics
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Track every scan.{' '}
            <span className="text-muted-foreground">Grow your reach.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Create dynamic QR codes and get instant insights on scans, locations, devices, and engagement — all in one dashboard.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Log in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: ScanLine,
              title: 'Real-Time Tracking',
              description: 'See every scan as it happens with live analytics and instant notifications.',
            },
            {
              icon: BarChart3,
              title: 'Detailed Analytics',
              description: 'Understand your audience with device, location, and time-based breakdowns.',
            },
            {
              icon: Shield,
              title: 'Self-Hosted & Private',
              description: 'Your data stays on your server. Full control, zero third-party tracking.',
            },
          ].map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="mb-4 rounded-lg bg-primary/10 p-3">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BarChart3 className="h-4 w-4" />
            QR Stats
          </div>
          <p className="text-sm text-muted-foreground">Self-hosted QR analytics</p>
        </div>
      </footer>
    </div>
  )
}

function Dashboard({ user }: { user: User }) {
  const stats = [
    { title: 'Total QR Codes', value: '0', description: 'QR codes created', icon: QrCode },
    { title: 'Total Scans', value: '0', description: 'All-time scans', icon: ScanLine },
    { title: 'Click Rate', value: '0%', description: 'Avg. engagement', icon: MousePointerClick },
    { title: 'Active Codes', value: '0', description: 'Currently active', icon: Activity },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">QR Stats</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {user.email}
            </span>
            <form action={signOut}>
              <Button variant="ghost" size="sm" type="submit">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome back{user.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ''}!
            </h2>
            <p className="text-muted-foreground">
              Here&apos;s an overview of your QR code performance.
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create QR Code
          </Button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="mb-4 rounded-full bg-muted p-4">
              <QrCode className="h-10 w-10 text-muted-foreground" />
            </div>
            <CardTitle className="mb-2 text-xl">No QR codes yet</CardTitle>
            <CardDescription className="mb-6 max-w-sm text-center">
              Create your first QR code and start tracking scans, clicks, and engagement in real time.
            </CardDescription>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First QR Code
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
