"use client"

import React from 'react'
import link rom "next/link";
import { usePathname } from "next/navigation";

function Header() {

    const pathname = usePathname()

  return (
    <header className='my-10 flex justify-between gap-5'>
      <link href="/">BookWise</link>

      <ul>
        <li>
          <link href="/library" className = "text-base cursor-pointer capitalize">
          library
          </link>
        </li>
      </ul>
    </header>
  )
}

export default Header