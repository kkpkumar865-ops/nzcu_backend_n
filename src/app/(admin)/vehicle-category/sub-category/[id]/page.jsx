'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import useToggle from '@/hooks/useToggle'
import { useDeleteVehicleSubCategoryMutation, useDisableVehicleSubCategoryMutation, useGetVehicleSubCategoryQuery } from '@/lib/api'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import noImage from '@/assets/images/default.png'
import useDebounce from '@/utils/useDebounce'
import VehicleSubCategoryForm from './VehicleSubCategoryForm'
import VehicleSubCategoryConfirmModal from './VehicleSubCategoryConfirmModal'
import { useParams } from 'next/navigation'

const SubCategoryRow = ({ idx, data, setIsUpdate, toggle, setCurrentData, confirmModalToggle, currentPage, handleStatus }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <Image
            width={100}
            height={100}
            src={data?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${data?.image}` : noImage}
            alt="avatar"
            className="avatar-sm rounded-circle border border-light border-3"
          />
        </div>
      </td>
      {/* <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.vehicleCategoryId?.name || '-'}</div>
        </div>
      </td> */}
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.name || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.baseFare}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.minimumPrice}</div>
        </div>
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
              icon="solar:trash-bin-minimalistic-2-broken"
              className="align-middle fs-18"
              onClick={() => {
                setCurrentData(data)
                confirmModalToggle()
              }}
            />
          </button>
        </div>
      </td>
    </tr>
  )
}

const VehicleSubCategorySection = () => {
  const { id } = useParams()
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)

  const { data: subCategoryData, isLoading } = useGetVehicleSubCategoryQuery({
    page: currentPage,
    search: debounceSearch,
    disable: status,
    categoryId: id,
  })

  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const [loading, setLoading] = useState(false)

  const { isTrue, toggle } = useToggle()
  const { isTrue: isTrueConfirmModal, toggle: confirmModalToggle } = useToggle()

  const [deleteSubCategory] = useDeleteVehicleSubCategoryMutation()
  const [disableSubCategory] = useDisableVehicleSubCategoryMutation()

  const handleDelete = async (Id) => {
    setLoading(true)
    try {
      const res = await deleteSubCategory({ subCategoryId: Id }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        confirmModalToggle()
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'vehicle sub category delete error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const handleStatus = async (Id, nextStatus) => {
    try {
      const res = await disableSubCategory({
        subCategoryId: Id,
        data: { disable: nextStatus },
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
      console.log(error, 'vehicle sub category status error')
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
    if (page >= 1 && page <= subCategoryData?.pagination?.pages) {
      setCurrentPage(page)
    }
  }

  const getPaginationRange = (current, total) => {
    const delta = 2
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
    const totalPages = subCategoryData?.pagination?.pages || 1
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
      {isLoading || !subCategoryData?.category ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card className="mt-4">
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              Vehicle Sub Category List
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
              Add Sub Category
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
                    <th style={{ width: 50 }}>S.No.</th>
                    <th>Image</th>
                    {/* <th>Category</th> */}
                    <th style={{ minWidth: 100 }}>Name</th>
                    <th>Base Fare</th>
                    <th>Minimum Price</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {subCategoryData?.category?.VehicleSubCategories?.length > 0 ? (
                    subCategoryData?.category?.VehicleSubCategories?.map((item, idx) => (
                      <SubCategoryRow
                        key={idx}
                        data={item}
                        idx={idx}
                        currentPage={currentPage}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        confirmModalToggle={confirmModalToggle}
                        handleStatus={handleStatus}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center">
                        No Vehicle Sub Category found.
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

                <li className={`page-item ${currentPage === subCategoryData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === subCategoryData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>

          <VehicleSubCategoryForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} categoryId={id}  pCities={subCategoryData?.category?.cityIds || []}/>
          <VehicleSubCategoryConfirmModal
            isTrue={isTrueConfirmModal}
            toggle={confirmModalToggle}
            handleDelete={handleDelete}
            currentData={currentData}
            loading={loading}
          />
        </Card>
      )}
    </>
  )
}

export default VehicleSubCategorySection
