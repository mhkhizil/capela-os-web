import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className=' w-full '>
   <h1 className=' text-left'>SECURITY/EXCHANGE</h1>
   {children}

    </div>
  )
}

export default layout
