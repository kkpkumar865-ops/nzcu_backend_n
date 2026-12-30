'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import { useDisableSubcriptionMutation, useGetLanguageQuery, useGetSubscriptionQuery, useGetTransactionQuery } from '@/lib/api'
import { formateTime } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TransactionUpdateForm from './TransactionUpdateForm'
import useDebounce from '@/utils/useDebounce'

const TransactionCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, currentPage, setStatusUpdate }) => {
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
          <div>{data?.amount || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.orderId || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2 text-capitalize">
          <div>{data?.transactionType || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2 text-capitalize">
          <div>{data?.category || '-'}</div>
        </div>
      </td>
      <td>
        <span className={`badge bg-${data?.type === 'debit' ? 'secondary' : data?.type === 'credit' ? 'primary' : 'dark'} text-white py-1 px-2`}>
          {data?.type}
        </span>
      </td>
      <td>
        <td>
          {data?.status === 'pending' ? (
            <Dropdown className="w-[350px]">
              <Dropdown.Toggle as="span" className={`badge cursor-pointer bg-warning-subtle text-warning py-1 px-2`} id="dropdown-status">
                {data?.status}
              </Dropdown.Toggle>

              <Dropdown.Menu className="dropdown-menu-end">
                <Dropdown.Item
                  onClick={() => {
                    setStatusUpdate('approve')
                    setIsUpdate(true)
                    setCurrentData(data)
                    toggle()
                  }}>
                  Approved
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => {
                    setStatusUpdate('reject')
                    setIsUpdate(false)
                    setCurrentData(data)
                    toggle()
                  }}>
                  Reject
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <span
              className={`badge bg-${
                data?.status === 'approve' ? 'success-subtle' : 'danger-subtle'
              } text-${data?.status === 'approve' ? 'success' : 'danger'} py-1 px-2`}>
              {data?.status}
            </span>
          )}
        </td>
      </td>

      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.transactionId || '-'}</div>
        </div>
      </td>
    </tr>
  )
}

const TransactionList = () => {
  const [status, setStatus] = useState('')
  const [transferType, setTransferType] = useState('')
  const [categoryType, setCategoryType] = useState('')
  const [statusUpdate, setStatusUpdate] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: transactionData, isLoading } = useGetTransactionQuery({
    page: currentPage,
    search: debounceSearch,
    Type: status,
    TransactionType: transferType,
    category: categoryType,
  })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()

  useEffect(() => {
    setCurrentPage(1)
  }, [search, status, transferType])

  const handlePageClick = (page) => {
    if (page >= 1 && page <= transactionData?.pagination?.pages) {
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
    const totalPages = transactionData?.pagination?.pages || 1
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
      {isLoading || !transactionData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Transaction List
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
                {status === '' ? 'All' : status === 'credit' ? 'Credit' : 'Debit'}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('credit')}>
                  Credit
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('debit')}>
                  Debit
                </Dropdown.Item>
              </DropdownMenu>
            </Dropdown>
            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {transferType === ''
                  ? 'All'
                  : transferType === 'wallet'
                    ? 'Wallet'
                    : transferType === 'bank'
                      ? 'Bank'
                      : transferType === 'cash'
                        ? 'Cash'
                        : 'System'}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setTransferType('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setTransferType('wallet')}>
                  Wallet
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setTransferType('bank')}>
                  Bank
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setTransferType('cash')}>
                  Cash
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setTransferType('system')}>
                  System
                </Dropdown.Item>
              </DropdownMenu>
            </Dropdown>
            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {categoryType === ''
                  ? 'All'
                  : categoryType === 'immediate'
                    ? 'Immediate'
                    : categoryType === 'rental'
                      ? 'Rental'
                      : categoryType === 'refund'
                        ? 'Refund'
                        : categoryType === 'penalty'
                          ? 'Penalty'
                          : categoryType === 'bonus'
                            ? 'Bonus'
                            : categoryType === 'commission'
                              ? 'Commission'
                              : categoryType === 'withdrawal'
                                ? 'Withdrawal'
                                : categoryType === 'wallet_topup'
                                  ? 'Wallet Top-up'
                                  : categoryType === 'cancellation_compensation'
                                    ? 'Cancellation Compensation'
                                    : 'System'}

                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('immediate')}>
                  Immediate
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('rental')}>
                  Rental
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('refund')}>
                  Refund
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('penalty')}>
                  Penalty
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('bonus')}>
                  Bonus
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('commission')}>
                  Commission
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('withdrawal')}>
                  Withdrawal
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('wallet_topup')}>
                  Wallet Top-up
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('cancellation_compensation')}>
                  Cancellation Compensation
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setCategoryType('rider_dues_collection')}>
                  Rider Dues Collection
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
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Amount
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      order Id
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Transaction Type
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Category Type
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Type
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Status
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Transaction Id
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactionData?.data?.length > 0 ? (
                    transactionData?.data?.map((item, idx) => (
                      <TransactionCard
                        key={idx}
                        data={item}
                        idx={idx}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        currentPage={currentPage}
                        setStatusUpdate={setStatusUpdate}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="text-center">
                        No Transaction found.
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

                <li className={`page-item ${currentPage === transactionData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === transactionData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <TransactionUpdateForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} statusUpdate={statusUpdate} />
        </Card>
      )}
    </>
  )
}
export default TransactionList
