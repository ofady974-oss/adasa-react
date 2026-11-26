import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import NotFound from './components/NotFound/NotFound';
import Blog from './components/Blog/Blog';
import About from './components/About/About';
import BlogDetails from './components/BlogDetails/BlogDetails';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';


let myRouting = createBrowserRouter([{
  path: "", element: <Layout />, children: [
    { index: true, element: <Home /> },
    { path: "/blog", element: <Blog /> },
    { path: "/blog/:slug", element: <BlogDetails /> },
    { path: "/about", element: <About /> },
    { path: "*", element: <NotFound /> },
  ],
},
]);


function App() {

  return (
    <RouterProvider router={myRouting}></RouterProvider>
  )
}

export default App
