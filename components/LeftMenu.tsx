import { FC } from 'react'
import ProfileCard from './ProfileCard'
import Navigation from './Navigation'
import Advertisement from './Advertisement'


interface LeftMenuProps {
  pageType: 'home' | 'profile'
}


const LeftMenu: FC<LeftMenuProps> = ({ pageType }) => {

  return (
    <>
      <section className='menu'>
        {pageType === 'home' && (
          <ProfileCard />
        )}
        <Navigation />
        <Advertisement size='md' />
      </section>
    </>
  )
}

export default LeftMenu