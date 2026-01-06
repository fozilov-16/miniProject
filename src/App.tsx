import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Layout from './Layout/Layout'
import Login from './pages/Login'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {
          path: '/Dashboard',
          element: <Dashboard/>,
        },
        {
          path: '/Login',
          element: <Login/>,
        },
      ]
    }
  ])
  return <RouterProvider router={router}/>
}

export default App