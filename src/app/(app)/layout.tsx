import dynamic from "next/dynamic"

import { CommandMenu } from "@/components/command-menu"
import { LeavesOverlay } from "@/components/leaves-overlay"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getAllDocs } from "@/features/doc/data/documents"

const ScrollToTop = dynamic(() =>
  import("@/components/scroll-to-top").then((mod) => mod.ScrollToTop)
)

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const docs = getAllDocs().map((doc) => ({
    slug: doc.slug,
    title: doc.metadata.title,
    category: doc.metadata.category,
  }))

  return (
    <div className="group/layout">
      <SiteHeader />
      <main className="max-w-screen overflow-clip px-2">{children}</main>
      <SiteFooter />
      <ScrollToTop />
      <CommandMenu docs={docs} blocks={[]} />
      <LeavesOverlay />
    </div>
  )
}
