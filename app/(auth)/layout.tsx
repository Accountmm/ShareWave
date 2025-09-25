import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className='flex-center h-[calc(100vh-50px)]'>
      {children}
    </main>
  )
}

export default layout