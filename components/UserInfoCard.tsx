import { FC } from 'react'
import Link from 'next/link'
import UserInfoBox from './UserInfoBox'
import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { Button } from './ui/button'

interface UserInfoCardProps {
  userId: string
}

const UserInfoCard: FC<UserInfoCardProps> = ({ userId }) => {
  return (
    <>
      <div className="content-container">
        {/* Top */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-gray-400 cursor-default">
            User Info
          </h3>
          <Link
            href={`/profile/${userId}/friend-requests`}
            className="text-blue-400 text-xs"
          >
            See All
          </Link>
        </div>

        {/* Bottom */}
        <div className='flex flex-col gap-2'>
          {/* User information  */}
          <div className='flex items-center gap-2'>
            <h2 className='text-gray-600 font-bold text-xl'>John Wick</h2>
            <span className='text-sm text-gray-500 font-semibold'>@killer</span>
          </div>

          <p
            className='text-gray-400 text-sm font-normal'
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur tempora quos nesciunt, nemo sapiente consequatur explicabo deleniti est ipsum id nobis veritatis laudantium ipsam ducimus eius eligendi excepturi itaque. Illo!
          </p>

          <UserInfoBox icon={<MapPin />} subTitle='Living in' title='Denver' />
          <UserInfoBox icon={<GraduationCap />} subTitle='Studied at' title='Harvard University' />
          <UserInfoBox icon={<BriefcaseBusiness />} subTitle='Works at' title='Google' />

          <div className='flex items-center justify-end my-4'>
            <div className='text-gray-400 text-sm font-semibold flex items-center gap-2'>
              <CalendarDays className='text-gray-500 w-4 h-4' />
              Joined on <span className='text-gray-500'>December 1, 2020</span>
            </div>
          </div>

          <Button variant={'secondary'} className='bg-blue-500 mb-2'>
            Send Friend Request
          </Button>

          <Button variant={'ghost'} className='text-red-500 ml-auto text-xs p-0'>
            Block User
          </Button>
        </div>
      </div >
    </>
  )
}

export default UserInfoCard