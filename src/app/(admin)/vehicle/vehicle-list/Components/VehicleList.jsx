'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import {
  useGetVehicleQuery,
  useDisableVehicleCategoryMutation,
  useUpdateVehicleMutation,
  useDisableVehicleMutation,
  useVerifyVehicleMutation,
} from '@/lib/api'
import { formateTime } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import VehicleForm from './VehicleForm'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import useDebounce from '@/utils/useDebounce'

const VehicleCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, handleStatus, currentPage, handleVerify }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      {/* <td>
        <div className="d-flex align-items-center gap-2">
          <Image
            width={100}
            height={100}
            src={data?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${data?.image}` : avatar1}
            alt="avatar"
            className="avatar-sm rounded-circle border border-light border-3"
          />
        </div>
      </td> */}
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleName || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleNumber || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleType?.name || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.driverId?.name || '-'}</div>
        </div>
      </td>
      <td>
        {data?.verificationStatus === 'pending' ? (
          <Dropdown className="w-[350px]">
            <Dropdown.Toggle as="span" className={`badge cursor-pointer bg-warning-subtle text-warning py-1 px-2`} id="dropdown-status">
              {data?.verificationStatus?.toUpperCase()}
            </Dropdown.Toggle>

            <Dropdown.Menu className="dropdown-menu-end">
              <Dropdown.Item
                onClick={() => {
                  // setIsUpdate(true)
                  // setCurrentData(data)
                  handleVerify(data?._id, 'verified')
                  // toggle()
                }}>
                Verified
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => {
                  // setIsUpdate(false)
                  // setCurrentData(data)
                  handleVerify(data?._id, 'rejected')
                  // toggle()
                }}>
                Rejected
              </Dropdown.Item>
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
      <td>
        <span
          className={`badge bg-${
            data?.vehicleStatus === 'Inactive'
              ? 'secondary'
              : data?.vehicleStatus === 'Active'
                ? 'primary'
                : data?.vehicleStatus === 'Maintenance'
                  ? 'info'
                  : 'dark'
          } text-white py-1 px-2`}>
          {data?.vehicleStatus}
        </span>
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
          <Link href={`/vehicle/vehicle-detail/${data?._id}`} className="btn btn-light btn-sm">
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
          {/* <Link href="" className="btn btn-soft-danger btn-sm">
            <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
          </Link> */}
        </div>
      </td>
    </tr>
  )
}

const VehicleList = () => {
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: vehicleData, isLoading } = useGetVehicleQuery({ page: currentPage, search: debounceSearch, disable: status })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()

  const [disableVehicle] = useDisableVehicleMutation()
  const [verifyVehicle] = useVerifyVehicleMutation()

  const handleStatus = async (Id, status) => {
    try {
      const res = await disableVehicle({
        vehicleId: Id,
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

  const handleVerify = async (Id, status) => {
    try {
      const res = await verifyVehicle({
        vehicleId: Id,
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
      console.log(error, 'Vehicle status error')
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
    if (page >= 1 && page <= vehicleData?.pagination?.pages) {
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
    const totalPages = vehicleData?.pagination?.pages || 1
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
      {isLoading || !vehicleData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Vehicle List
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
            <div
              className="btn btn-sm btn-primary"
              onClick={() => {
                setIsUpdate(false)
                toggle()
              }}>
              Add Vehicle
            </div>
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
                    <th>Vehicle Name</th>
                    <th
                      style={{
                        minWidth: 100,
                      }}>
                      Vehicle No.
                    </th>
                    <th>Vehicle Type</th>
                    <th>Driver</th>
                    <th>Verification Status</th>
                    <th>Vehicle Status</th>

                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleData?.data?.length > 0 ? (
                    vehicleData?.data?.map((item, idx) => (
                      <VehicleCard
                        key={idx}
                        data={item}
                        idx={idx}
                        currentPage={currentPage}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        handleStatus={handleStatus}
                        handleVerify={handleVerify}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        No Vehicle found.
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

                <li className={`page-item ${currentPage === vehicleData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === vehicleData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <VehicleForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
        </Card>
      )}
    </>
  )
}
export default VehicleList
