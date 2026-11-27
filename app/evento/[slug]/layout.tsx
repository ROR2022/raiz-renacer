import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return {
    manifest: `/evento/${slug}/manifest.webmanifest`,
  }
}

export default function EventLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
