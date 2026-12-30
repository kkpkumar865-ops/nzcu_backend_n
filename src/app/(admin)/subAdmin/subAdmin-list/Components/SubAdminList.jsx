'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useDeleteAdminSubAdminMutation, useGetSubAdminsQuery, useToggleAdminSubAdminMutation } from '@/lib/api'
import Image from 'next/image'
import Link from 'next/link'
import React, { Fragment, useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import SubAdminForm from './SubAdminForm'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import useDebounce from '@/utils/useDebounce'
import ConfirmModal from './ConfirmModal'

const SubAdminCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, handleStatus, currentPage, onDeleteClick }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <Image
            width={100}
            height={100}
            src={data?.image || avatar1}
            alt="avatar"
            className="avatar-sm rounded-circle border border-light border-3"
          />
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>{data?.name || '-'}</div>
          <div>{data?.email || '-'}</div>
          <div>{data?.phone || '-'}</div>
        </div>
      </td>
      <td>
        {(data?.permissions?.length > 0 &&
          data.permissions.map((assignItem, id) => (
            <Fragment key={id}>
              <span className="badge bg-primary-subtle text-primary py-1 px-2 fs-11 m-1">{assignItem}</span>
              &nbsp;
            </Fragment>
          ))) || (
          <Fragment>
            <span className={`badge bg-info text-white py-1 px-2 fs-11`}>No Permissions</span>
            &nbsp;
          </Fragment>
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
          {/* <Link href="" className="btn btn-light btn-sm">
            <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
          </Link> */}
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
          <button className="btn btn-soft-primary btn-sm" type="button" onClick={() => onDeleteClick(data)}>
            <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
          </button>
        </div>
      </td>
    </tr>
  )
}

const SubAdminList = () => {
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: subAdminData, isLoading } = useGetSubAdminsQuery()
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()

  const { isTrue: isTrueConfirmModal, toggle: confirmModalToggle } = useToggle()
  const [loading, setLoading] = useState(false)

  const [toggleSubAdmin] = useToggleAdminSubAdminMutation()
  const [deleteSubAdmin] = useDeleteAdminSubAdminMutation()

  const handleStatus = async (Id, status) => {
    try {
      const res = await toggleSubAdmin({ subadminId: Id }).unwrap()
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
      console.log(error, 'sub admin status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  const handleDelete = async (Id) => {
    setLoading(true)
    try {
      const res = await deleteSubAdmin({ subadminId: Id }).unwrap()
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
      console.log(error, 'sub admin delete error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [search, status])

  const handlePageClick = (page) => {
    setCurrentPage(page)
  }

  const renderPagination = () => {
    return null
  }

  const sections = Array.isArray(subAdminData?.subadmins) ? subAdminData?.subadmins : Array.isArray(subAdminData?.data) ? subAdminData?.data : []

  const filteredData = sections.filter((item) => {
    const matchesSearch = debounceSearch
      ? `${item?.name || ''} ${item?.email || ''} ${item?.phone || ''}`.toLowerCase().includes(debounceSearch.toLowerCase())
      : true

    const matchesStatus = status === '' ? true : status === 'true' ? !!item?.disable : status === 'false' ? !item?.disable : true

    return matchesSearch && matchesStatus
  })

  const pageSize = 20
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize))
  const safeCurrentPage = Math.min(Math.max(currentPage, 1), totalPages)
  const paginatedData = filteredData.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize)
  return (
    <>
      {isLoading || !subAdminData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Sub Admin List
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
              Add Sub Admin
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
            {/* <Dropdown>
          <DropdownToggle as={'a'} href="#" className="btn btn-sm btn-outline-light content-none" data-bs-toggle="dropdown" aria-expanded="false">
            This Month
            <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
          </DropdownToggle>
          <DropdownMenu className="dropdown-menu-end">
            <Link href="" className="dropdown-item">
              Download
            </Link>
            <Link href="" className="dropdown-item">
              Export
            </Link>
            <Link href="" className="dropdown-item">
              Import
            </Link>
          </DropdownMenu>
        </Dropdown> */}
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
                      Name & Email
                    </th>
                    <th
                      style={{
                        minWidth: 80,
                        maxWidth: 150,
                      }}>
                      Permissions
                    </th>

                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData?.length > 0 ? (
                    paginatedData?.map((item, idx) => (
                      <SubAdminCard
                        key={idx}
                        data={item}
                        idx={idx}
                        currentPage={safeCurrentPage}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        handleStatus={handleStatus}
                        onDeleteClick={(row) => {
                          setCurrentData(row)
                          confirmModalToggle()
                        }}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center">
                        No Sub Admin found.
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

                <li className="page-item disabled">
                  <span className="page-link">
                    {safeCurrentPage} / {totalPages}
                  </span>
                </li>

                <li className={`page-item ${safeCurrentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => handlePageClick(currentPage + 1)} disabled={safeCurrentPage === totalPages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <SubAdminForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
          <ConfirmModal
            isTrue={isTrueConfirmModal}
            toggle={confirmModalToggle}
            currentData={currentData}
            handleDelete={handleDelete}
            loading={loading}
          />
        </Card>
      )}
    </>
  )
}
export default SubAdminList
