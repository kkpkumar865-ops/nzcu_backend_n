'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import { useDisableDriverMutation, useGetDriverQuery, useVerifyDriverMutation, useVerifyImageDriverMutation } from '@/lib/api'
import { formateTime } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import DriverForm from './DriverForm'
import NotificationForm from './NotificationForm'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import useDebounce from '@/utils/useDebounce'

const DriverCard = ({ idx, data, setIsUpdate, toggle, notiToggle, setCurrentData, handleStatus, currentPage, handleImageVerify, handleVerify }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <Image
            width={100}
            height={100}
            src={data?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${data?.image}` : avatar1}
            alt="avatar"
            className="avatar-sm rounded-circle border border-light border-3"
          />
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>{data?.name || '-'}</div>
          <div>{data?.phone || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>
            {data?.wallet?.walletBalance
              ? new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                }).format(data.wallet.walletBalance)
              : '0'}
          </div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.rating?.toFixed(1) || 'N/A'}</div>
        </div>
      </td>
      <td>
        {data?.imageVerificationStatus === 'pending' ||
        data?.imageVerificationStatus === 'verified' ||
        data?.imageVerificationStatus === 'rejected' ? (
          <Dropdown className="w-[350px]">
            <Dropdown.Toggle
              as="span"
              className={`badge cursor-pointer bg-${data?.imageVerificationStatus === 'pending' ? 'warning' : data?.imageVerificationStatus === 'verified' ? 'success' : 'danger'}-subtle text-${data?.imageVerificationStatus === 'pending' ? 'warning' : data?.imageVerificationStatus === 'verified' ? 'success' : 'danger'} py-1 px-2`}
              id="dropdown-status">
              {data?.imageVerificationStatus?.toUpperCase()}
            </Dropdown.Toggle>

            <Dropdown.Menu className="dropdown-menu-end">
              {(data?.imageVerificationStatus === 'pending' || data?.imageVerificationStatus === 'rejected') && (
                <Dropdown.Item
                  onClick={() => {
                    handleImageVerify(data?._id, 'verified')
                  }}>
                  Verified
                </Dropdown.Item>
              )}
              {(data?.imageVerificationStatus === 'pending' || data?.imageVerificationStatus === 'verified') && (
                <Dropdown.Item
                  onClick={() => {
                    handleImageVerify(data?._id, 'rejected')
                  }}>
                  Rejected
                </Dropdown.Item>
              )}
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <span
            className={`badge bg-${
              data?.imageVerificationStatus === 'verified' ? 'success-subtle' : 'danger-subtle'
            } text-${data?.imageVerificationStatus === 'verified' ? 'success' : 'danger'} py-1 px-2`}>
            {data?.imageVerificationStatus?.toUpperCase()}
          </span>
        )}
      </td>
      <td>
        {data?.verificationStatus === 'pending' || data?.verificationStatus === 'verified' || data?.verificationStatus === 'rejected' ? (
          <Dropdown className="w-[350px]">
            <Dropdown.Toggle
              as="span"
              className={`badge cursor-pointer bg-${data?.verificationStatus === 'pending' ? 'warning' : data?.verificationStatus === 'verified' ? 'success' : 'danger'}-subtle text-${data?.verificationStatus === 'pending' ? 'warning' : data?.verificationStatus === 'verified' ? 'success' : 'danger'} py-1 px-2`}
              id="dropdown-status">
              {data?.verificationStatus?.toUpperCase()}
            </Dropdown.Toggle>

            <Dropdown.Menu className="dropdown-menu-end">
              {(data?.verificationStatus === 'pending' || data?.verificationStatus === 'rejected') && (
                <Dropdown.Item
                  onClick={() => {
                    handleVerify(data?._id, 'verified')
                  }}>
                  Verified
                </Dropdown.Item>
              )}
              {(data?.verificationStatus === 'pending' || data?.verificationStatus === 'verified') && (
                <Dropdown.Item
                  onClick={() => {
                    handleVerify(data?._id, 'rejected')
                  }}>
                  Rejected
                </Dropdown.Item>
              )}
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <span
            className={`badge bg-${
              data?.verificationStatus === 'verified' ? 'success-subtle' : 'danger-subtle'
            } text-${data?.verificationStatus === 'verified' ? 'success' : 'danger'} py-1 px-2`}>
            {data?.verificationStatus?.toUpperCase()}
          </span>
        )}
      </td>

      {/* <td>
        <FormCheck
          type="switch"
          id="switch2"
          className="cursor-pointer"
          checked={data?.disable}
          onChange={() => handleStatus(data?._id, !data?.disable)}
        />
      </td> */}
      <td>
        <FormCheck
          type="switch"
          id={`switch-${data?._id}`}
          className={`cursor-pointer form-check form-switch ${data?.disable ? 'switch-disabled' : 'switch-enabled'}`}
          checked={data?.disable}
          onChange={() => handleStatus(data?._id, !data?.disable)}
        />
        <style>{`
                      .switch-disabled .form-check-input:checked {
                        background-color: #dc3545 !important;
                        border-color: #dc3545 !important;
                        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='white'/%3e%3c/svg%3e") !important;
                      }
                      .switch-enabled .form-check-input:not(:checked) {
                        background-color: #22ba73ff !important;
                        border-color: #198754 !important;
                        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='white'/%3e%3c/svg%3e") !important;
                        opacity: 1 !important;
                      }
                      .switch-disabled .form-check-input:not(:checked) {
                        background-color: #6c757d !important;
                        border-color: #6c757d !important;
                      }
                    `}</style>
      </td>
      <td>
        <div className="d-flex gap-2">
          <Link href={`/driver/driver-detail/${data?._id}`} className="btn btn-light btn-sm">
            <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
          </Link>
          <button className="btn btn-soft-primary btn-sm" type="button">
            <IconifyIcon
              icon="solar:pen-2-broken"
              className="align-middle fs-18"
              onClick={() => {
                setIsUpdate(true)
                setCurrentData(data)
                toggle()
              }}
            />
          </button>
          <button className="btn btn-soft-primary btn-sm" type="button">
            <IconifyIcon
              icon="solar:bell-bold-duotone"
              className="align-middle fs-18"
              onClick={() => {
                setIsUpdate(true)
                setCurrentData(data)
                notiToggle()
              }}
            />
          </button>
        </div>
      </td>
    </tr>
  )
}

const DriverList = () => {
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: driverData, isLoading } = useGetDriverQuery({ page: currentPage, search: debounceSearch, disable: status })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()
  const { isTrue: isNoti, toggle: notiToggle } = useToggle()

  const [disableDriver] = useDisableDriverMutation()
  const [verifyImage] = useVerifyImageDriverMutation()
  const [verifyDriver] = useVerifyDriverMutation()

  const handleStatus = async (Id, status) => {
    try {
      const res = await disableDriver({
        driverId: Id,
        data: { disable: status },
      }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'Category status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  const handleImageVerify = async (Id, status) => {
    try {
      const res = await verifyImage({
        driverId: Id,
        data: { status: status },
      }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'Image verify status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  const handleVerify = async (Id, status) => {
    try {
      const res = await verifyDriver({
        driverId: Id,
        data: { verificationStatus: status },
      }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'Verification status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [search, status])

  const handlePageClick = (page) => {
    if (page >= 1 && page <= driverData?.pagination?.pages) {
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
    const totalPages = driverData?.pagination?.pages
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

  const downloadExcel = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/export/excel?role=drivers`, {
      method: 'GET',
      headers: {
        Authorization: `${typeof window !== 'undefined' ? localStorage.getItem('coreToken') : null}`,
        'Content-Type': 'application/json',
      },
    })
    const result = await res.json()

    if (result.success) {
      const link = document.createElement('a')
      link.href = result.data
      link.download = 'driver_data.xlsx' // rename if needed
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const downloadPdf = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/export/pdf?role=drivers`, {
      method: 'GET',
      headers: {
        Authorization: `${typeof window !== 'undefined' ? localStorage.getItem('coreToken') : null}`,
        'Content-Type': 'application/json',
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline',
      },
    })
    const result = await res.json()

    if (result.success) {
      window.open(result.data, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <>
      {isLoading || !driverData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Driver List
            </CardTitle>
            <form className="app-search d-none d-md-block ms-2">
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
            </form>

            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {status === '' ? 'All' : status === 'false' ? 'Enable' : 'Disable'}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('false')}>
                  Enable
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('true')}>
                  Disable
                </Dropdown.Item>
              </DropdownMenu>
            </Dropdown>
            <div
              className="btn btn-sm btn-primary"
              onClick={() => {
                setIsUpdate(false)
                toggle()
              }}>
              Add Driver
            </div>
            <div className="btn btn-sm btn-primary" onClick={() => downloadExcel()}>
              Export Excel
            </div>
            <div className="btn btn-sm btn-primary" onClick={() => downloadPdf()}>
              Export PDF
            </div>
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
                    <th>Image</th>
                    <th
                      style={{
                        minWidth: 100,
                      }}>
                      Name
                    </th>
                    <th>Wallet</th>
                    <th>Rating</th>

                    <th>Image Verify</th>
                    <th>Profile Verify</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {driverData?.data?.length > 0 ? (
                    driverData?.data?.map((item, idx) => (
                      <DriverCard
                        key={idx}
                        data={item}
                        idx={idx}
                        currentPage={currentPage}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        notiToggle={notiToggle}
                        setCurrentData={setCurrentData}
                        handleStatus={handleStatus}
                        handleImageVerify={handleImageVerify}
                        handleVerify={handleVerify}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center">
                        No Driver found.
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

                <li className={`page-item ${currentPage === driverData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === driverData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <DriverForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
          <NotificationForm isUpdate={isUpdate} isTrue={isNoti} toggle={notiToggle} currentData={currentData} />
        </Card>
      )}
    </>
  )
}
export default DriverList
