import React, { useState } from "react"
import { Input, Button } from "antd"
import { Facebook, Twitter, Instagram } from "lucide-react"
import { useAppStore } from "../store/useAppStore"
import { useNavigate } from "react-router-dom"

const Login: React.FC = () => {
  const login = useAppStore(state => state.login)
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      await login(name, password)
      navigate("/Dashboard")
    } catch {
      setError("Неверный логин или пароль")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-100 to-indigo-200">
      <div className="relative w-[400px] bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome</h2>
        <p className="text-gray-500 mb-6 text-center">
          Sign in to access your dashboard and manage your missions.
        </p>
        <div className="flex gap-4 mb-6">
          <Facebook className="w-8 h-8 p-1 rounded-full border border-gray-300 text-blue-600 cursor-pointer hover:bg-blue-50 transition" />
          <Twitter className="w-8 h-8 p-1 rounded-full border border-gray-300 text-sky-400 cursor-pointer hover:bg-sky-50 transition" />
          <Instagram className="w-8 h-8 p-1 rounded-full border border-gray-300 text-pink-500 cursor-pointer hover:bg-pink-50 transition" />
        </div>
        <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
          <Input placeholder="Name" size="large" value={name} onChange={e => setName(e.target.value)} />
          <Input.Password placeholder="Password" size="large" value={password} onChange={e => setPassword(e.target.value)} />
          <a className="text-indigo-600 text-sm self-end">Forgot password?</a>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="primary" size="large" htmlType="submit" loading={loading} className="mt-2">SIGN IN</Button>
        </form>
      </div>
    </div>
  )
}

export default Login
