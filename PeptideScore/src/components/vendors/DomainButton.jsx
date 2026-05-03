import React from 'react'
import Link from 'next/link'
import { ExternalLink } from "lucide-react"
export default function DomainButton({link}) {
  return (
    <Link href={`https://${link}?utm_medium=company_profile&utm_source=peptidescore&utm_campaign=domain_click/`} target='_blank' className='flex items-center justify-center gap-1 bg-white border-2 rounded-full border-blue-500 p-2 text-blue-500 w-[180px] h-[45px] cursor-pointer text-[14px]'>
      <span>Visit website</span>
      <ExternalLink  className='w-4 h-4'/>
    </Link>
  )
}
