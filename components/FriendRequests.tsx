import FriendAction from "./FriendAction"
import { Button } from "./ui/button"

const FriendRequests = () => {
  return (
    <>
      <section className="bg-white p-4 rounded-xl flex flex-col gap-6 shadow-md">
        {/* Top */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-gray-400 cursor-default">Friend Requests</h3>
          <Button
            variant={'ghost'}
            className="text-blue-400 text-xs"
          >
            See All
          </Button>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3">
          <FriendAction type="request" />
          <FriendAction type="request" />
          <FriendAction type="request" />
          <FriendAction type="request" />

        </div>
      </section>
    </>
  )
}

export default FriendRequests