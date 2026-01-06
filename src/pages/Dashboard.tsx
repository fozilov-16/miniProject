import React, { useState } from "react"
import { useAppStore } from "../store/useAppStore"
import { useNavigate } from "react-router-dom"

const Dashboard: React.FC = () => {
  const agent = useAppStore(state => state.agent)
  const balance = useAppStore(state => state.balance)
  const notifications = useAppStore(state => state.notifications)
  const steal = useAppStore(state => state.steal)
  const gift = useAppStore(state => state.gift)
  const resetBalance = useAppStore(state => state.resetBalance)
  
  const navigate = useNavigate()
  
  const [customAmount, setCustomAmount] = useState(0)

  if (!agent) return <div>Loading...</div>

  const handleLogout = () => navigate("/login")

  return (
    <div className="h-[870px] rounded-2xl p-8 bg-gray-100 dark:bg-gray-900 transition-colors duration-300 md:h-[460px]">
      <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-gray-200">
        Welcome, {agent.name}!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 dark:from-blue-700 dark:to-blue-900 text-white p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition duration-300">
          <h2 className="text-lg font-semibold mb-2">Level</h2>
          <p className="text-3xl font-bold">{agent.level}</p>
        </div>

        <div className="bg-gradient-to-r from-green-400 to-green-600 dark:from-green-700 dark:to-green-900 text-white p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition duration-300">
          <h2 className="text-lg font-semibold mb-2">Balance</h2>
          <p className="text-3xl font-bold">${balance}</p>
        </div>

        <div className="bg-gradient-to-r from-purple-400 to-purple-600 dark:from-purple-700 dark:to-purple-900 text-white p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition duration-300">
          <h2 className="text-lg font-semibold mb-2">Notifications</h2>
          <ul className="list-disc list-inside text-white">
            {notifications.slice(-3).map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          onClick={() => gift(+100)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Gift $100
        </button>

        <button
          onClick={() => steal(-100)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Steal $100
        </button>

        <div className="flex gap-2 items-center">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(Number(e.target.value))}
            placeholder="Enter amount"
            className="w-32 p-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          />
          <button
            onClick={() => steal(-customAmount)}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
          >
            Steal Custom
          </button>
        </div>

        <button
          onClick={resetBalance}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Reset
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Dashboard
