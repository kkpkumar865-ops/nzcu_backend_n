'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import { useDisableSubcriptionMutation, useGetLanguageQuery, useGetOrderQuery, useGetSubscriptionQuery, useGetTransactionQuery } from '@/lib/api'
import { formateTime } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import OrderUpdateForm from './OrderUpdateForm'
import useDebounce from '@/utils/useDebounce'

const OrderCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, currentPage }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Name :- {data?.userId?.name || '-'}</div>
          <div>Phone :- {data?.userId?.phone || '-'}</div>
          <div>Eamil :- {data?.userId?.email || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Name :- {data?.driverId?.name || '-'}</div>
          <div>Phone :- {data?.driverId?.phone || '-'}</div>
          <div>Eamil :- {data?.driverId?.email || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleType?.name || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleId?.vehicleName || '-'}</div>
        </div>
      </td>
      <td>
        <span
          className={`badge bg-${data?.orderStatus === 'Cancelled' ? 'danger' : data?.orderStatus === 'Completed' ? 'success' : 'secondary'} text-white py-1 px-2`}>
          {data?.orderStatus}
        </span>
      </td>
      <td>
        <span
          className={`badge bg-${data?.paymentMethod === 'Cash' ? 'primary' : data?.paymentMethod === 'Online' ? 'secondary' : 'info'} text-white py-1 px-2`}>
          {data?.paymentMethod}
        </span>
      </td>
      <td>
        <div className="d-flex gap-2">
          <Link href={`/order/order-detail/${data?._id}`} className="btn btn-light btn-sm">
            <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
          </Link>
        </div>
      </td>
    </tr>
  )
}

const OrderList = () => {
  const [status, setStatus] = useState('Completed,Cancelled,Pending')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: orderData, isLoading } = useGetOrderQuery({
    page: currentPage,
    search: debounceSearch,
    status: status,
  })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()

  useEffect(() => {
    setCurrentPage(1)
  }, [search, status])

  const handlePageClick = (page) => {
    if (page >= 1 && page <= orderData?.pagination?.pages) {
      setCurrentPage(page)
    }
  }

  const getPaginationRange = (current, total) => {
    const delta = 2 // pages around current
    const range = []
    const rangeWithDots = []

    let left = Math.max(2, current - delta)
    let right = Math.min(total - 1, current + delta)

    for (let i = left; i <= right; i++) {
      range.push(i)
    }

    if (left > 2) {
      rangeWithDots.push('...')
    }

    rangeWithDots.push(...range)

    if (right < total - 1) {
      rangeWithDots.push('...')
    }

    return [1, ...rangeWithDots, total]
  }

  const renderPagination = () => {
    const totalPages = orderData?.pagination?.pages || 1
    if (!totalPages || totalPages <= 1) return null

    const pages = getPaginationRange(currentPage, totalPages)

    return pages.map((page, index) => {
      if (page === '...') {
        return (
          <li key={`dots-${index}`} className="page-item disabled">
            <span className="page-link">…</span>
          </li>
        )
      }

      return (
        <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
          <button className="page-link" onClick={() => handlePageClick(page)}>
            {page}
          </button>
        </li>
      )
    })
  }

  return (
    <>
      {isLoading || !orderData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Order List
            </CardTitle>
            {/* <form className="app-search d-none d-md-block ms-2">
              <div className="position-relative">
                <input
                  type="search"
                  className="form-control py-1 "
                  placeholder="Search..."
                  autoComplete="off"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </form> */}
            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {status === 'Completed,Cancelled,Pending' ? 'All' : status}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('Completed,Cancelled,Pending')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('Pending')}>
                  Pending
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('Completed')}>
                  Completed
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('Cancelled')}>
                  Cancelled
                </Dropdown.Item>
              </DropdownMenu>
            </Dropdown>
          </CardHeader>
          <div>
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th
                      style={{
                        width: 50,
                      }}>
                      S.No.
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      User Details
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Driver Details
                    </th>
                    <th>Vehicle Type</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                    <th>Payment Type</th>
                    <th>View</th>
                  </tr>
                </thead>
                <tbody>
                  {orderData?.data?.length > 0 ? (
                    orderData?.data?.map((item, idx) => (
                      <OrderCard
                        key={idx}
                        data={item}
                        idx={idx}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        currentPage={currentPage}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="text-center">
                        No Order found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <CardFooter className="border-top">
            <nav aria-label="Page navigation">
              <ul className="pagination justify-content-end mb-0">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => handlePageClick(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                  </button>
                </li>

                {renderPagination()}

                <li className={`page-item ${currentPage === orderData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === orderData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <OrderUpdateForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
        </Card>
      )}
    </>
  )
}
export default OrderList
