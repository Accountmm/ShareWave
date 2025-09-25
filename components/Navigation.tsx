import { CalendarSync, GalleryVerticalEnd, Images, LandPlot, Newspaper, ScrollText, Settings, SquarePlay, Store, VenetianMask } from "lucide-react"
import Link from "next/link"
import NavigationLink from "./NavigationLink"

const Navigation = () => {
  return (
    <>
      <div className="content-container">

        <NavigationLink icon={<Images />} text="My posts" navigateTo="/" />
        <NavigationLink icon={<VenetianMask />} text="Activity" navigateTo="/" />
        <NavigationLink icon={<Store />} text="Marketplace" navigateTo="/" />
        <NavigationLink icon={<CalendarSync />} text="Events" navigateTo="/" />
        <NavigationLink icon={<GalleryVerticalEnd />} text="Album" navigateTo="/" />
        <NavigationLink icon={<SquarePlay />} text="Videos" navigateTo="/" />
        <NavigationLink icon={<Newspaper />} text="News" navigateTo="/" />
        <NavigationLink icon={<LandPlot />} text="Courses" navigateTo="/" />
        <NavigationLink icon={<ScrollText />} text="Lists" navigateTo="/" />
        <NavigationLink icon={<Settings />} text="Settings" navigateTo="/" />

      </div>
    </>
  )
}

export default Navigation

{/* <Link href={'/'} className="flex gap-4 items-center">
          <Images size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">My posts</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <VenetianMask size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Activity</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <Store size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Marketplace</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <CalendarSync size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Events</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <GalleryVerticalEnd size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Album</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <SquarePlay size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Videos</span>
        </Link> */}

{/* <Link href={'/'} className="flex gap-4 items-center">
          <Newspaper size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">News</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <LandPlot size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Courses</span>
        </Link>
        <Link href={'/'} className="flex gap-4 items-center">
          <ScrollText size={18} className="text-gray-500" />
          <span className="text-sm text-gray-400 font-semibold">Lists</span>
        </Link> */}