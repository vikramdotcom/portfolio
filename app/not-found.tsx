import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-900 px-4 text-white">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="bg-gradient-to-r from-purple-400 via-purple-600 to-purple-800 bg-clip-text text-9xl font-bold text-transparent">
          404
        </h1>
        <h2 className="text-3xl font-semibold text-gray-200">Page Not Found</h2>
        <p className="text-lg text-gray-400">Sorry, the page you're looking for doesn't exist or has been moved.</p>
        <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
          <Button asChild className="bg-purple-600 hover:bg-purple-700">
            <Link href="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white"
          >
            <Link href="/projects" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              View Projects
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
