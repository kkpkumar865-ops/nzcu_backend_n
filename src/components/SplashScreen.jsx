'use client'

import Image from 'next/image'
import logoDark from '@/assets/images/logo.png'
import { useEffect, useState } from 'react'

export default function SplashScreen() {
  const [logo, setLogo] = useState('')

  useEffect(() => {
    const fetchLogo = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/getCompany`)
      const data = await res.json()

      if (data?.logo) {
        setLogo(`${process.env.NEXT_PUBLIC_IMAGE_URL}/${data.logo}`)
      }
    }

    fetchLogo()
  }, [])

  return (
    <div id="splash-screen">
      {logo ? (
        <Image src={logo} alt="Logo" width={120} height={80} priority />
      ) : (
        <Image src={logoDark} alt="Default Logo" width={120} height={80} priority />
      )}
    </div>
  )
}
