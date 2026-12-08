import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayOut from './mainLayout/MainLayOut'
import Home from './Components/Home'
import Map from './Components/Map'
import Reports from './Components/Reports'
import ReportDetail from './Components/ReportDetail'
import SubmitReport from './Components/SubmitReport'
import Companies from './Components/Companies'
import Login from './Components/Login'
import Register from './Components/Register'
import { AuthProvider } from './context/AuthContext'

const route = createBrowserRouter([{
  path: "", element: <MainLayOut />, children: [
    { index: true, element: <Home /> },
    { path: "map", element: <Map /> },
    { path: "reports", element: <Reports /> },
    { path: "reports/new", element: <SubmitReport /> },
    { path: "reports/:id", element: <ReportDetail /> },
    { path: "companies", element: <Companies /> },
    { path: "login", element: <Login /> },
    { path: "register", element: <Register /> },
  ]
}])

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={route} />
    </AuthProvider>
  )
}

export default App
