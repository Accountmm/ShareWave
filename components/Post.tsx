import Image from 'next/image'
import { FC } from 'react'
import { Button } from './ui/button'
import { Ellipsis, Heart, MessageCircle, Share } from 'lucide-react'
import Link from 'next/link'
import Comments from './Comments'

interface PostProps {

}

const Post: FC<PostProps> = ({ }) => {
  return (
    <>
      <article className='flex flex-col gap-4 '>
        {/* user */}
        <div className='flex items-center justify-between'>
          <Link href={'/'} className='flex items-center gap-2 cursor-pointer '>
            <Image
              src={'https://images.unsplash.com/photo-1722929606674-73c6e0bf7b17?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full ring-1 ring-blue-500  object-cover "
              alt='user image'
            />

            <b className='text-sm font-semibold text-gray-500 '>
              User name
            </b>
          </Link>

          <Button variant={'ghost'} className='text-gray-500 hover:text-gray-600 transition-all duration-100 '>
            <Ellipsis size={20} />
          </Button>
        </div>
        {/* Description */}
        <div className='flex flex-col gap-4'>
          <div className='w-full min-h-96 relative '>
            <Image
              src={'https://images.unsplash.com/photo-1591293835940-934a7c4f2d9b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              fill={true}
              className="object-cover "
              alt='Post image'
            />
          </div>
          <p className='text-gray-500 font-semibold text-base'>Post description goes</p>
        </div>
        {/* Interaction */}
        <div className='flex items-center justify-between '>
          <div className='flex gap-4'>
            <div className='flex items-center gap-2 bg-slate-100 p-2  rounded-xl'>
              <Button variant={'ghost'} className='text-gray-400 hover:text-red-500 transition-all duration-100 w-4 h-4'>
                <Heart />
              </Button>

              <span className='text-gray-500 text-sm'>
                123 <span className='hidden sm:inline'>Likes</span>
              </span>
            </div>

            <div className='flex items-center gap-2 bg-slate-100 p-2  rounded-xl'>
              <Button variant={'ghost'} className='text-gray-400 hover:text-gray-500 transition-all duration-100 w-4 h-4'>
                <MessageCircle />
              </Button>

              <span className='text-gray-500 text-sm'>
                123 <span className='hidden sm:inline'>Comments</span>
              </span>
            </div>

          </div>

          <div className='flex items-center gap-2 bg-slate-100 p-2  rounded-xl'>
            <Button variant={'ghost'} className='text-gray-400 hover:text-gray-500 transition-all duration-100 w-4 h-4'>
              <Share />
            </Button>

            <span className='text-gray-500 text-sm'>
              123 <span className='hidden sm:inline'>Shares</span>
            </span>
          </div>
        </div>

        <Comments />
      </article>
    </>
  )
}

export default Post