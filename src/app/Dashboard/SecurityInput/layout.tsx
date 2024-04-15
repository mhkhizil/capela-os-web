import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className=' my-8 w-full '>
   <h1 className='  px-4 text-left  text-[#FFFF]'>EXCHANGE/SECURITY</h1>
   {children}

    </div>
  )
}

export default layout
