import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/6401142/images/logo-header.png"
          alt="Barber Logo"
          className="h-10"
        />

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-white text-sm uppercase tracking-wide">
          {["home", "about", "story", "team", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="border-b-2 border-transparent hover:border-gold transition"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Off-canvas menu */}
      {open && (
        <div className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center gap-8 text-white text-lg uppercase">
          {["home", "about", "story", "team", "contact"].map((item) => (
            <button key={item} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
