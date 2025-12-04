import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import ListPage from './pages/ListPage'
import DetailPage from './pages/DetailPage'
import FormPage from './pages/FormPage'
import './styles.css'
// ripple util attaches a global listener to elements with `.ripple`
import './utils/ripple'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}> 
          <Route index element={<ListPage />} />
          <Route path="items/new" element={<FormPage />} />
          <Route path="items/:id/edit" element={<FormPage />} />
          <Route path="items/:id" element={<DetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
