
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

interface UserMediaCardProps {
  userId: string
}

const UserMediaCard: FC<UserMediaCardProps> = ({ userId }) => {
  return (
    <>
      <div className="content-container">
        {/* Top */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-gray-400 cursor-default">
            User media
          </h3>
          <Link
            href={`/`}
            className="text-blue-400 text-xs"
          >
            See All
          </Link>
        </div>

        {/* Media content goes here */}
        <div className='flex flex-wrap gap-5'>
          <div className='relative rounded-md overflow-hidden w-1/5 h-24'>
            <Image
              src={'https://images.unsplash.com/photo-1751104486292-e35ffb54b336?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt='user media'
              fill
              className='object-cover'
            />
          </div>
          <div className='relative rounded-md overflow-hidden w-1/5 h-24'>
            <Image
              src={'https://images.unsplash.com/photo-1751104486292-e35ffb54b336?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt='user media'
              fill
              className='object-cover'
            />
          </div>
          <div className='relative rounded-md overflow-hidden w-1/5 h-24'>
            <Image
              src={'https://images.unsplash.com/photo-1751104486292-e35ffb54b336?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt='user media'
              fill
              className='object-cover'
            />
          </div>
          <div className='relative rounded-md overflow-hidden w-1/5 h-24'>
            <Image
              src={'https://images.unsplash.com/photo-1751104486292-e35ffb54b336?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt='user media'
              fill
              className='object-cover'
            />
          </div>
        </div>
      </div >
    </>
  )
}

export default UserMediaCard