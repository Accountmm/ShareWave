'use client'

import Link from 'next/link'
import React from 'react'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet'
import { Menu } from 'lucide-react'

const MobileNav = () => {

  return (
    <section className=' md:hidden '>
      <Sheet >
        <SheetTrigger
          className='cursor-pointer flex items-center '
        >
          <Menu size={24} className='text-blue-500' />
        </SheetTrigger>

        <SheetContent
          side='right'
          className='border-none bg-white transition-all duration-300'
        >
          <SheetTitle hidden={true} className='text-center text-lg font-semibold text-blue-500'>
            Mobile navigatioin
          </SheetTitle>
          <SheetHeader className=' '>
            <SheetClose asChild={true} >
              <nav className='flex flex-col gap-4 items-center  '>
                <SheetClose asChild={true}>
                  <Link href={'/'}>Friends</Link>
                </SheetClose>
                <SheetClose asChild={true}>
                  <Link href={'/'}>Groups</Link>
                </SheetClose>
                <SheetClose asChild={true}>
                  <Link href={'/'}>Stories</Link>
                </SheetClose>
                <SheetClose asChild={true}>
                  <Link href={'/'}>Login</Link>
                </SheetClose>
              </nav>
            </SheetClose>
          </SheetHeader>
        </SheetContent>
      </Sheet >
    </section>
  )
}

export default MobileNav