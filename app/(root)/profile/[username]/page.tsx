
import Feed from '@/components/Feed'
import LeftMenu from '@/components/LeftMenu'
import RightMenu from '@/components/RightMenu'
import UserProfile from '@/components/UserProfile'
import prisma from '@/lib/client'
import * as React from 'react'


interface PageProps {
  params: Promise<{ username: string }> // Type the params as a Promise
}

const page: React.FC<PageProps> = async ({ params }) => {
  const resolvedParams = await params; // Await the promise directly
  const { username } = resolvedParams;
  return (
    <main className='flex gap-6 pt-6'>
      <div className='hidden xl:block w-[20%]'>
        <LeftMenu pageType='profile' />
      </div>
      <div className='w-full lg:w-[70%] xl:w-[50%]'>

        <div className='flex flex-col gap-6'>
          <UserProfile username={username} />
          <Feed />
        </div>
      </div>
      <div className='hidden lg:block w-[30%]'>
        {/* <RightMenu userId={username} /> */}
      </div>
    </main>
  )
}

export default page