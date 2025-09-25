import { Cake } from "lucide-react"
import FriendAction from "./FriendAction"

const Birthdays = () => {
  return (
    <>
      <section className="bg-white p-4 rounded-xl flex flex-col gap-6 shadow-md">
        {/* Top */}
        <h3 className="font-semibold text-sm text-gray-400 cursor-default">Birthdays</h3>
        {/* Bottom */}
        <div className="flex flex-col gap-3">
          <FriendAction type="birthday" />

          <div className="flex items-center justify-center gap-3 bg-gray-400/10 p-2 rounded-lg">
            <Cake size={35} className="text-gray-700" strokeWidth={1} />
            <div className="text-gray-500">
              <h4 className="text-base font-medium">Upcoming birthdays</h4>
              <p className="text-sm font-normal" >See other 16 have upcoming birthdays</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Birthdays