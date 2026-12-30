'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useGetOrderDetailsQuery } from '@/lib/api'
import Image from 'next/image'
import logoDark from '@/assets/images/logo-dark.png'
import checkImg from '@/assets/images/check-2.png'
import { getProductData } from '@/helpers/data'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Alert, Card, CardBody, CardTitle, Col, Row, Spinner } from 'react-bootstrap'
import { currency } from '@/context/constants'
import PageTItle from '@/components/PageTItle'
import Link from 'next/link'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'
import { formateTime } from '@/utils/date'

const OrderDetails = () => {
  const { id } = useParams() || {}
  const { data: orderDetail, isLoading } = useGetOrderDetailsQuery({ orderId: id })

  return (
    <>
      <PageTItle title="ORDER DETAILS" />
      <Row className="justify-content-center">
        {isLoading || !orderDetail ? (
          <Col xs={12}>
            <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
              <Spinner />
            </div>
          </Col>
        ) : (
          <Col xs={12} sm={10}>
            <Link href="/order/order-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
              <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
              <span>Back to Order List</span>
            </Link>
            <Card>
              <CardBody>
                <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                  <div className="row">
                    <div className="col-12 col-sm-6">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 rounded-circle"
                          src={orderDetail?.data?.userId?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${orderDetail?.data?.userId?.image}` : avatar1}
                          alt="logo-dark"
                          height={100}
                          width={100}
                        />
                      </div>
                      <div className="mt-4">
                        <h4>User Name : {orderDetail?.data?.userId?.name || '-'}</h4>
                        <p>User Email : {orderDetail?.data?.userId?.email || '-'}</p>
                        <p>User Phone : {orderDetail?.data?.userId?.phone || '-'}</p>
                      </div>
                      <div className="mt-4">
                        <h4>Driver Name : {orderDetail?.data?.driverId?.name || '-'}</h4>
                        <p>Driver Email : {orderDetail?.data?.driverId?.email || '-'}</p>
                        <p>Driver Phone : {orderDetail?.data?.driverId?.phone || '-'}</p>
                      </div>
                      <div className="mt-4">
                        <h4>Start Location : {orderDetail?.data?.startLocation?.address || '-'}</h4>
                        <p>Longitude : {orderDetail?.data?.startLocation?.coordinates?.at(0) || 'N/A'}</p>
                        <p>Latitude : {orderDetail?.data?.startLocation?.coordinates?.at(1) || 'N/A'}</p>
                      </div>
                      <div className="mt-4">
                        <h4>End Location : {orderDetail?.data?.endLocation?.address || '-'}</h4>
                        <p>Longitude : {orderDetail?.data?.endLocation?.coordinates?.at(0) || 'N/A'}</p>
                        <p>Latitude : {orderDetail?.data?.endLocation?.coordinates?.at(1) || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <div className="table-responsive">
                        <table className="table table-borderless mb-0">
                          <tbody>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Vehicle Type : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.vehicleType?.name || '-'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Vehicle Name : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.vehicleId?.vehicleName || '-'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Distance : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.distance || 'N/A'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Duration : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.duration || 'N/A'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Weather : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.weather || '-'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Traffic : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.traffic || '-'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Total Fare : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.totalFare || 'N/A'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Order Type : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{orderDetail?.data?.orderType || '-'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0 text-dark"> Ride Otp : </p>
                              </td>
                              <td className="text-end text-dark px-0 py-1">{orderDetail?.data?.rideOtp || 'N/A'}</td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0 text-dark "> cancellation Reason : </p>
                              </td>
                              <td className="text-end text-dark px-0 py-1">{orderDetail?.data?.cancellationReason || '-'}</td>
                            </tr>

                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Order Date : </p>
                              </td>
                              <td className="text-end text-dark fw-medium px-0 py-1">{formateTime(orderDetail?.data?.createdAt)}</td>
                            </tr>

                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Payment Method : </p>
                              </td>
                              <td className="text-end px-0 py-1">
                                <span className={`badge bg-${orderDetail?.data?.paymentMethod ? 'primary' : 'success'} text-white  px-2 py-1 fs-13`}>
                                  {orderDetail?.data?.paymentMethod}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className="p-0 pe-5 py-1">
                                <p className="mb-0">Status : </p>
                              </td>
                              <td className="text-end px-0 py-1">
                                <span className={`badge bg-${'info'} text-white  px-2 py-1 fs-13`}>{orderDetail?.data?.orderStatus}</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="position-absolute top-100 start-50 translate-middle">
                    <Image src={checkImg} alt="check-2" className="img-fluid" />
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>
        )}
      </Row>
    </>
  )
}

export default OrderDetails
