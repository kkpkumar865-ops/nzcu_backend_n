import { Col, Row } from 'react-bootstrap'
import PageTItle from '@/components/PageTItle'
import HomeSectionList from './Components/HomeSectionList'

export const metadata = {
  title: 'Home Sections',
}

const HomeSectionsPage = () => {
  return (
    <>
      <PageTItle title="HOME SECTIONS" />
      <Row>
        <Col xl={12}>
          <HomeSectionList />
        </Col>
      </Row>
    </>
  )
}

export default HomeSectionsPage
