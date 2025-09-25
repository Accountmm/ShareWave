import { FC, JSX } from 'react'

interface UserInfoBoxProps {
  icon: JSX.Element
  subTitle: string
  title: string
}

const UserInfoBox: FC<UserInfoBoxProps> = ({ icon, subTitle, title }) => {
  return (
    <>
      <div className='flex items-center gap-5'>
        <div className='text-gray-500 w-4 h-4'>{icon}</div>
        <span className='text-gray-400 font-medium text-sm'>
          {subTitle}
          &nbsp;
          <strong className='text-gray-500 font-semibold'>{title}</strong>
        </span>
      </div>
    </>
  )
}

export default UserInfoBox