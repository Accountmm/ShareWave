'use client'

import Link from 'next/link'
import React from 'react'
import MobileNav from './MobileNav'
import { Bell, CircleUser, GalleryHorizontalEnd, Handshake, House, Mails, Search, Users } from 'lucide-react'
import { ClerkLoading } from '@clerk/nextjs'
import { ClerkLoaded, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'
import { Input } from './ui/input'
import { Label } from './ui/label'


const Navbar = ({ className }: { className?: string }) => {
  return (
    <>
      <nav className={`h-[50px] bg-white flex-center  z-50  ${className}`}>
        <div className='container flex items-center'>

          {/* left */}

          <div className='md:hidden lg:block w-[20%]'>
            <Link
              href={'/'}
              className=' text-xl font-bold text-blue-600 cursor-pointer '
            >
              ShareWave
            </Link>
          </div>
          {/* center */}
          <div className='hidden w=[50%] md:flex justify-between items-center'>
            <div className='flex items-center gap-4'>
              <Link
                href={'/'}
                className='text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1'
              >
                <House size={20} />
                <span>Home</span>
              </Link>
              <Link
                href={'/friends'}
                className='text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1'
              >
                <Handshake size={20} />
                <span>Friends</span>
              </Link>
              <Link
                href={'/stories'}
                className='text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1'
              >
                <GalleryHorizontalEnd size={20} />
                <span>Stories</span>
              </Link>
            </div>

            <div className='hidden xl:flex items-center bg-slate-100 rounded-xl text-[#395F9F] w-[40%]'>
              <Input id='search' type='search' className='hidden xl:flex border-none outline-none  shadow-none' />
              <Label htmlFor='search' className='flex items-center justify-center px-2 cursor-pointer' >
                <Search size={20} />
              </Label>
            </div>
          </div>


          {/* right */}
          <div className='w-[30%] flex items-center justify-end gap-4 xl:gap-8 ml-auto '>
            <ClerkLoading >
              <div className="flex flex-row gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-700 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-blue-700 animate-bounce [animation-delay:-.3s]" />
                <div className="w-2 h-2 rounded-full bg-blue-700 animate-bounce [animation-delay:-.5s]" />
              </div>
            </ClerkLoading>
            <ClerkLoaded>
              <SignedIn>
                <Link href={'/people'} className=''>
                  <Users size={20} className='text-gray-700 hover:text-blue-600 transition-colors duration-300' />
                </Link>
                <Link href={'/messages'} className=''>
                  <Mails size={20} className='text-gray-700 hover:text-blue-600 transition-colors duration-300' />
                </Link>
                <Link href={'/notifications'} className=''>
                  <Bell size={20} className='text-gray-700 hover:text-blue-600 transition-colors duration-300' />
                </Link>
                <UserButton />
              </SignedIn>
              <SignedOut>
                <Link href={'/sign-up'} className='flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors duration-300'>
                  <CircleUser size={25} />
                  <span>Sign Up</span>
                </Link>
              </SignedOut>
            </ClerkLoaded>
            <MobileNav />
          </div >
        </div>
      </nav >
    </>
  )
}

export default Navbar