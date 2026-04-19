import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './routes/Home'
import ToolPage from './routes/ToolPage'
import MyEvents from './routes/MyEvents'
import Explore from './routes/Explore'
import About from './routes/About'
import Privacy from './routes/Privacy'
import Terms from './routes/Terms'
import NotFound from './routes/NotFound'

function App() {
  const { pathname } = useLocation()
  const currentYear = new Date().getFullYear()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-brand-500/30">
      <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-black tracking-tighter gradient-text">EventHub</Link>
          <div className="hidden md:flex gap-8 text-sm font-semibold">
            <Link to="/" className="hover:text-brand-400 transition-colors">Home</Link>
            <Link to="/explore" className="hover:text-brand-400 transition-colors">Explore Tools</Link>
            <Link to="/my-events" className="hover:text-brand-400 transition-colors">My Planning</Link>
            <Link to="/about" className="hover:text-brand-400 transition-colors">About</Link>
          </div>
          <Link to="/explore" className="btn-premium py-2 px-5 text-sm md:flex hidden">
            Get Started
          </Link>
          {/* Mobile Menu Icon could go here */}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/my-events" element={<MyEvents />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/:slug" element={<ToolPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-white/5 py-16 px-6 bg-slate-900/50 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4 col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-black gradient-text">EventHub</Link>
            <p className="text-slate-500 text-sm max-w-sm">
              The world's most comprehensive suite of free, client-side event planning tools. 
              Designed for privacy, speed, and ease of use.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link to="/explore" className="hover:text-brand-400">All Tools</Link></li>
              <li><Link to="/my-events" className="hover:text-brand-400">My Saved Plans</Link></li>
              <li><Link to="/about" className="hover:text-brand-400">Our Mission</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link to="/privacy" className="hover:text-brand-400">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-400">Terms of Service</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-brand-400">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-xs">
          <div>&copy; {currentYear} Event Tools Hub. All rights reserved. 100% Client-Side & Offline Ready.</div>
          <div className="flex gap-4">
            <span>Made with ❤️ for Event Planners</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
