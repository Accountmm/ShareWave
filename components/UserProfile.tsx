'use server'

import prisma from '@/lib/client'
import Image from 'next/image'
import { FC } from 'react'

interface UserProfileProps {
  username: string
}

const UserProfile: FC<UserProfileProps> = async ({ username }) => {


  if (!username) return <h1>not found</h1> // ! You should redirect to 404 page 

  const user = await prisma.user.findUnique({
    where: { username: username }
  })

  console.log(user)

  return (
    <>
      <div className='flex flex-col items-center justify-center'>
        <div className='w-full h-64 relative flex items-end justify-center'>
          <Image
            src={'https://images.unsplash.com/photo-1547700055-b61cacebece9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
            fill={true}
            alt='profile banner'
            className='object-cover rounded-sm'
          />
          <Image
            src={'https://images.unsplash.com/photo-1546561892-65bf811416b9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
            alt="profile picture"
            width={80}
            height={80}
            className="w-20 h-20 rounded-full object-cover z-10 translate-y-10 ring-1  ring-white"
          />
        </div>
        <div className="flex flex-col gap-2 items-center mt-8">
          <h2 className="font-medium text-black text-xl mt-4">Edward Gabriel</h2>

          <div className='flex items-center gap-5'>
            <span className='flex flex-col  items-center text-gray-400 font-normal text-sm'>
              <strong className='text-black font-semibold'>142</strong>
              Posts
            </span>
            <span className='flex flex-col  items-center text-gray-400 font-normal text-sm'>
              <strong className='text-black font-semibold'>1.3K</strong>
              Posts
            </span>
            <span className='flex flex-col  items-center text-gray-400 font-normal text-sm'>
              <strong className='text-black font-semibold'>1.2K</strong>
              Posts
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export default UserProfile