import { FC } from 'react'
import FriendRequests from './FriendRequests'
import Birthdays from './Birthdays'
import Advertisement from './Advertisement'
import UserInfoCard from './UserInfoCard'
import UserMediaCard from './UserMediaCard'

interface RightMenuProps {
  userId?: string
}

const RightMenu: FC<RightMenuProps> = ({ userId }) => {
  return (
    <section className="menu">
      {!!userId ? (
        <>
          <UserInfoCard userId={userId} />
          <UserMediaCard userId={userId} /></>
      )
        : (
          <>
            <FriendRequests />
            <Birthdays />
            <Advertisement size="md" />
          </>
        )}
    </section>
  )

}

export default RightMenu