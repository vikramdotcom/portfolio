import { site } from "@/content/site"

export default function Footer() {
  return (
    <footer id="site-footer" className="bg-background py-20 text-foreground">
      <div className="container mx-auto space-y-6 px-6 text-center">
        <h2 className="text-2xl font-bold text-brand">Let's Connect!</h2>
        <p className="text-muted-foreground">Follow me on my social media and stay updated.</p>
        <hr className="my-6 border-border" />
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
