import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChangelogAI — Auto-generate changelogs from GitHub',
  description: 'Analyzes commit messages, PR descriptions, and code changes to generate customer-facing changelogs automatically. Built for product managers and engineering leads at SaaS companies.',
  keywords: 'changelog, github, ai, openai, release notes, saas, developer tools',
  openGraph: {
    title: 'ChangelogAI — Auto-generate changelogs from GitHub',
    description: 'Transform technical commits and PRs into marketing-ready release notes with AI.',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c38bb933-86eb-4eab-bca1-ed6f067c6461"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
