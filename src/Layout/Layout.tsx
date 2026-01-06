import React from "react"
import { NavLink, Outlet } from "react-router-dom"

const Layout: React.FC = () => {
  const menuItems = ["Dashboard", "Login"]

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="fixed top-4 left-4 right-4 flex items-center justify-between px-6 h-18 rounded-2xl bg-white/10 backdrop-blur-md z-50">
        <div className="relative flex justify-center w-full">
          <ul className="flex gap-6 justify-center">
            {menuItems.map((item) => (
              <li key={item} className="relative">
                <NavLink
                  to={`/${item}`}
                  className={({ isActive }) =>
                    `font-medium text-black px-2 py-1 rounded hover:bg-white/20 transition ${
                      isActive ? "bg-white/20" : ""
                    }`
                  }
                >
                  {item}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="pt-24 px-4">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
