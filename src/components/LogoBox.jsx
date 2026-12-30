import logoDark from '@/assets/images/logo.png'
import logoLight from '@/assets/images/logo.png'
// import logoSm from '@/assets/images/logo-sm.png';
import Image from 'next/image'
import Link from 'next/link'
const LogoBox = () => {
  return (
    <div className="logo-box">
      <Link href="/" className="logo-dark">
        {/* <Image src={logoSm} width={28} height={26} className="logo-sm" alt="logo sm" /> */}
        <Image src={logoDark} width={160} height={40} className="logo-lg" alt="logo dark" style={{ height: 70, width: 70 }} />
      </Link>
      <Link href="/" className="logo-light">
        {/* <Image src={logoSm} width={28} height={26} className="logo-sm" alt="logo sm" /> */}
        <Image src={logoLight} width={160} height={40} className="logo-lg" alt="logo light" style={{ height: 70, width: 70 }} />
      </Link>
    </div>
  )
}
export default LogoBox
