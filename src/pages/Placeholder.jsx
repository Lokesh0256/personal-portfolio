
import { Link, useLocation } from 'react-router-dom'

export default function Placeholder() {
  const location = useLocation()

  const pageNames = {
    '/about': 'About Me',
    '/projects': 'Projects',
    '/contact': 'Contact',
  }

  const pageName = pageNames[location.pathname] || 'Page'

  return (
    <main className="min-h-[calc(100dvh-88px)] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm tracking-widest uppercase text-[#83a9d4]">
        Coming soon
      </p>

      <h1 className="text-5xl font-bold text-[#303d4d] mt-4">
        {pageName}
      </h1>

      <p className="text-[#8290a0] mt-4">
        This page is currently being planned.
      </p>

      <Link
        to="/"
        className="mt-8 text-[#638dbb] underline underline-offset-4"
      >
        Back to Home
      </Link>
    </main>
  )
}
