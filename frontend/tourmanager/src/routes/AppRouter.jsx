import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import PackageList from '../pages/PackageList'
import PackageDetailPage from '../pages/PackageDetailPage'
import ThanksPage from '../pages/ThanksPage'
const AppRouter = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path="/packages" element={<PackageList />} />
            <Route path='/packages/:id' element={<PackageDetailPage />} />
            <Route path='/thanks' element={<ThanksPage />} />
        </Routes>
    </BrowserRouter>
  )
}

export default AppRouter