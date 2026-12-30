import { Col, Row } from 'react-bootstrap'
import OrderList from './Components/OrderList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Order List',
}
const OrderListPage = () => {
  return (
    <>
      <PageTItle title="ORDER LIST" />
      <Row>
        <Col xl={12}>
          <OrderList />
        </Col>
      </Row>
    </>
  )
}
export default OrderListPage
