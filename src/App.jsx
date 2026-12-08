import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayOut from './mainLayout/MainLayOut'
import Home from './Components/Home'
import Map from './Components/Map'
import Reports from './Components/Reports'
import Companies from './Components/Companies'
import ReportDetail from './Components/ReportDetail'


const route =    createBrowserRouter([{
  path:""  ,element:<MainLayOut/>,children:[
    {index:true , element:<Home/>},
    {path:"map", element:<Map/>},
    {path:"reports", element:<Reports/>},
    {path:"reports/:id", element:<ReportDetail/>},
    {path:"companies" , element:<Companies/>},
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
