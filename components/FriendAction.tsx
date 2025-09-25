import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'
import { Button } from './ui/button'
import { Cake, Check, X } from 'lucide-react'

interface FriendActionProps {
  type: 'request' | 'birthday'
}

const FriendAction: FC<FriendActionProps> = ({ type }) => {
  return (
    <>
      <div className='flex items-center justify-between '>
        {/* User info */}
        <div className='flex items-center gap-2'>
          <Link href={'/'} className='flex items-center gap-2 cursor-pointer '>
            <Image
              src={'https://images.unsplash.com/photo-1722929606674-73c6e0bf7b17?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              width={32}
              height={32}
              className="w-8 h-8 rounded-full ring-1 ring-blue-500  object-cover "
              alt='user image'
            />

            <b className='text-sm font-semibold text-gray-500 '>
              User name
            </b>
          </Link>
        </div>

        {/* Action buttons */}
        {type === 'request' && (
          <div className='flex items-center gap-1  '>
            <Button variant={'secondary'} className='bg-blue-500 rounded-full  w-6 h-6'>
              <Check />
            </Button>
            <Button variant={'secondary'} className='bg-gray-400 rounded-full  w-6 h-6 '>
              <X />
            </Button>
          </div>
        )}

        {type === 'birthday' && (
          <Button variant={'secondary'} className='bg-blue-500 px-2 py-1 font-medium text-base' >
            Celebarate
          </Button>
        )}
      </div>
    </>
  )
}

export default FriendAction