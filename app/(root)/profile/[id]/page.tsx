'use server'

import Feed from '@/components/Feed'
import LeftMenu from '@/components/LeftMenu'
import RightMenu from '@/components/RightMenu'
import UserProfile from '@/components/UserProfile'
import * as React from 'react'


interface PageProps {
  params: Promise<{ id: string }> // Type the params as a Promise
}

const page: React.FC<PageProps> = ({ params }) => {
  const { id } = React.use(params)
  return (
    <main className='flex gap-6 pt-6'>
      <div className='hidden xl:block w-[20%]'>
        <LeftMenu pageType='profile' />
      </div>
      <div className='w-full lg:w-[70%] xl:w-[50%]'>

        <div className='flex flex-col gap-6'>
          <UserProfile />
          <Feed />
        </div>
      </div>
      <div className='hidden lg:block w-[30%]'>
        <RightMenu userId={id} />
      </div>
    </main>
  )
}

export default page