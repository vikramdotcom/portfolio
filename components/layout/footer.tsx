import { site } from "@/content/site"

export default function Footer() {
  return (
    <footer className="bg-zinc-900 py-20 text-white">
      <div className="container mx-auto space-y-6 px-6 text-center">
        <h2 className="text-2xl font-bold text-purple-400">Let's Connect!</h2>
        <p className="text-gray-400">Follow me on my social media and stay updated.</p>
        <hr className="my-6 border-gray-700" />
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
