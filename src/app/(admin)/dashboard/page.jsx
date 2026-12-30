import Stats from './components/Stats'
import Conversions from './components/Conversions'
import Orders from './components/Orders'
import PageTItle from '@/components/PageTItle'

const DashboardClient = () => {
  return (
    <>
      <PageTItle title="Dashboard" />
      <Stats />
      {/* <Conversions /> */}
      {/* <Orders /> */}
    </>
  )
}

export default DashboardClient
