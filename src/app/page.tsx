"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md p-4 fixed w-full top-0 z-10">
        <nav className="flex justify-center gap-8 font-medium">
          <button
            onClick={() => setActivePage("home")}
            className={`hover:text-green-600 ${activePage === "home" ? "text-green-600 font-bold" : ""}`}
          >
            Home
          </button>
          <button
            onClick={() => setActivePage("about")}
            className={`hover:text-green-600 ${activePage === "about" ? "text-green-600 font-bold" : ""}`}
          >
            About
          </button>
          <button
            onClick={() => setActivePage("contact")}
            className={`hover:text-green-600 ${activePage === "contact" ? "text-green-600 font-bold" : ""}`}
          >
            Contact
          </button>
        </nav>
      </header>

      <main className="flex-1 pt-24 px-6">
        {/* Home Page */}
        {activePage === "home" && (
          <section className="text-center">
            <h1 className="text-4xl font-bold mb-4 text-green-700">Welcome to Abdul Rehman's Website</h1>
            <p className="text-lg text-gray-600 mb-6">
              Ye Home Page hai jo Next.js 15 aur Tailwind CSS ke sath banaya gaya hai. 
              Isme aapko ek simple aur clean design milega.
            </p>
            {/* Image example */}
            <img
              src="https://images.unsplash.com/photo-1508780709619-79562169bc64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Tech Workspace"
              className="mx-auto rounded-xl shadow-lg w-128 max-w-2xl"
            />
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-green-700">About Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ye About Page hai. Yahan Abdul Rehman apne project ka mission aur vision 
              share karta hai. Next.js fast aur scalable websites banane ke liye best framework hai.
            </p>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-4">Aap Abdul Rehman se yahan rabta kar saktay ho:</p>
            <div className="space-y-2">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-green-600 hover:underline">
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a href="tel:+923458229007" className="block text-green-600 hover:underline">
                📞 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Abdul Rehman | Built with Next.js 15 & Tailwind CSS
      </footer>
    </div>
  )
}

export default Page
