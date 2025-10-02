import React from 'react'
import { Navbar } from '../components/storefront/Navbar'

function StoreFrontLayout({children}: {children: React.ReactNode} ) {

  return (
    <>
      <Navbar/>
      <main className='max-w-7xl mx-auto px-4'>
        {children}
      </main>
        
    </>
  )
}

export default StoreFrontLayout
