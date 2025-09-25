import { FC } from 'react'
import { Button } from './ui/button'
import { Ellipsis } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface AdvertisementProps {
  size?: 'sm' | 'md' | 'lg'
}


const Advertisement: FC<AdvertisementProps> = ({ size = 'md' }) => {
  return (
    <>
      <div className='flex flex-col gap-2 bg-white p-4 rounded-xl shadow-md'>
        <div className='flex items-center justify-between font-medium '>
          <h3 className='text-sm text-gray-400'>Sponsered Ads</h3>
          <Button variant={'ghost'} className='text-gray-500 hover:text-gray-600 transition-all duration-100 '>
            <Ellipsis size={20} />
          </Button>
        </div>
        <div className={`flex items-center flex-col ${size === 'sm' ? 'gap-2' : 'gap-4'}`}>
          <Link
            href={'https://www.porsche.com/usa'}
            className={`w-full relative  ${size === 'sm' ? 'h-24' : size === 'md' ? 'h-36' : 'h-48'}`}
            target='_blank'
          >
            <Image
              src={'https://images.unsplash.com/photo-1634673970798-a15ae56f6c65?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
              alt={'Advertisement'}
              fill={true}
              className='rounded-lg object-cover'
            />
          </Link>
        </div>
      </div>
    </>
  )
}

export default Advertisement