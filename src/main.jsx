import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './component/Dashboard.jsx'
import Orders from './component/Orders.jsx'
import Login from './component/Login.jsx'
import Home from './component/Home.jsx'
import Add from './component/Add.jsx'
import View from './component/View.jsx'
import Protected from './component/Protected.jsx'
import { ToastContainer, Zoom } from 'react-toastify';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [

      {
        path: '/',
        element: <Home />
      },
      {
        path: "Dash",
        element: (
          <Protected>
            <Dashboard />
          </Protected>
        ),
      },
      {
        path: 'Order',
        element: (
          <Protected>
            <Orders />
          </Protected>
        )


      },
      {
        path: 'Login',
        element: <Login />
      },
      {
        path: '/Add',
        element: <Add />
      },
      {
        path: '/view/:id',
        element: <View />
      }





    ]
  }



])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer
      position="top-right"
      autoClose={2000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Zoom}
    />
  </StrictMode>,


)
