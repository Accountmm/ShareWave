import Link from 'next/link'
import { FC } from 'react'

interface NavigationLinkProps {
  icon: React.ReactNode
  navigateTo: string
  text: string
}

const NavigationLink: FC<NavigationLinkProps> = ({ icon, text, navigateTo }) => {
  return (
    <>
      <Link
        href={navigateTo}
        className="flex gap-3 items-center group transition-all duration-200"
      >
        <div className='text-gray-500 transform transition-transform duration-200 scale-85 group-hover:scale-100 group-hover:text-blue-500'>
          {icon}
        </div>
        <span className="text-sm text-gray-400 font-semibold group-hover:text-blue-500 transition-colors duration-200">
          {text}
        </span>
      </Link>
    </>
  )
}

export default NavigationLink