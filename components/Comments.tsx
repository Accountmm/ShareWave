import { FC } from 'react'
import { Input } from './ui/input'
import { Ellipsis, Smile, ThumbsDown, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import Link from 'next/link'

interface CommentsProps {

}

const Comments: FC<CommentsProps> = ({ }) => {
  return (
    <>
      <div className='flex flex-col gap-6'>
        {/* WRITE COMMENTS */}
        <div className='flex items-center justify-between gap-2'>
          <Image
            src={'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
            alt="story image"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full ring-1 ring-blue-500 object-cover block"
          />
          <div className='flex bg-slate-100  items-center justify-between rounded-xl text-sm px-1 py-1 w-full  '>
            <Input
              placeholder='Write a comment...'
              className='text-black bg-transparent shadow-none  w-full border-none'

            />
            <Button
              className=" text-gray-400 hover:text-gray-500 transition-all duration-100 w-[25px] h-[25px]"
              variant={"ghost"}
            >
              <Smile className='w-full h-full' />
            </Button>
          </div>
        </div>
        {/* SEE COMMENTS */}
        <div className=''>
          {/* Comment */}
          <div className='flex flex-col items-start '>
            {/* User info */}
            <Link href={'/'} className='flex items-center gap-2 '>
              <Image
                src={'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                alt="story image"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full ring-1 ring-blue-500 object-cover block"
              />
              <h3 className='font-bold text-gray-500 text-sm'>User Name</h3>
            </Link>

            {/* Comment content */}
            <div className=' p-3 text-sm rounded-xl w-full text-gray-500 font-semibold flex justify-between items-start'>
              <p className='my-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veniam laudantium itaque delectus voluptate commodi quae cum dolore expedita, adipisci minus tempora repellat nemo cumque quas facilis aliquam facere consequuntur maxime.</p>
              <Button variant={'ghost'} className=' cursor-pointer text-gray-500 hover:text-gray-600 transition-all duration-100 '>
                <Ellipsis size={20} />
              </Button>
            </div>
            {/* Comment options */}
            <div className='flex items-center gap-3'>
              <div className='flex items-center gap-2 '>
                <div className='flex items-center gap-1 bg-slate-100 p-2  rounded-xl'>
                  <Button variant={'ghost'} className='text-gray-400 hover:text-gray-500 transition-all duration-100 w-4 h-4'>
                    <ThumbsUp />
                  </Button>

                  <span className='text-gray-500 text-sm'>
                    50
                  </span>
                </div>

                <Button className='p-2 bg-slate-100 rounded-xl text-gray-400 hover:text-gray-500 transition-all duration-100 '>
                  <ThumbsDown />
                </Button>
              </div>

              <Button variant={'ghost'} className='tex-sm text-gray-400 hover:text-gray-500 ' >
                Reply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Comments