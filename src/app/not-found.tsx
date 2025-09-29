import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Film } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full">
      <div className="p-8 bg-card rounded-xl shadow-lg flex flex-col items-center gap-4">
        <Film className="w-24 h-24 text-primary" strokeWidth={1} />
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mt-4">Page Not Found</h2>
        <p className="text-muted-foreground max-w-sm">
          Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  )
}
