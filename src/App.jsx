import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayOut from './mainLayout/MainLayOut'
import Home from './Components/Home'
import Map from './Components/Map'
import Reports from './Components/Reports'
import Comprasies from './Components/Comprasies'


const route =    createBrowserRouter([{
  path:""  ,element:<MainLayOut/>,children:[
    {index:true , element:<Home/>},
    {path:"map", element:<Map/>},
    {path:"Reports", element:<Reports/>},
    {path:"companies" , element:<Comprasies/>},
  ]
}])

function App() {
  return (
    <>
    <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
