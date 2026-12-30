'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import useToggle from '@/hooks/useToggle'
import {
  useDeleteHomeSectionMutation,
  useDisableHomeSectionMutation,
  useGetHomeSectionsQuery,
} from '@/lib/api'
import React, { useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, FormCheck, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import HomeSectionForm from './HomeSectionForm'
import ConfirmModal from './ConfirmModal'

const HomeSectionRow = ({ idx, data, onEdit, onDeleteClick, onToggleDisable }) => {
  return (
    <tr>
      <td>{idx + 1}</td>
      <td>{data?.sectionType || '-'}</td>
      <td>{data?.title || '-'}</td>
      <td>{data?.subtitle || '-'}</td>
      <td>{data?.order ?? '-'}</td>
      {/* <td>{Array.isArray(data?.images) ? data.images.length : 0}</td> */}
      {/* <td>
        <FormCheck
          type="switch"
          id={`home-section-disable-${data?._id}`}
          className="cursor-pointer"
          checked={!!data?.disable}
          onChange={() => onToggleDisable(data)}
        />
      </td> */}
            <td>
              <FormCheck
                type="switch"
                id={`switch-${data?._id}`}
                className={`cursor-pointer form-check form-switch ${data?.disable ? 'switch-disabled' : 'switch-enabled'}`}
                checked={data?.disable}
                onChange={() => onToggleDisable(data)}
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
          <button className="btn btn-soft-primary btn-sm" type="button" onClick={() => onEdit(data)}>
            <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
          </button>
          <button className="btn btn-soft-primary btn-sm" type="button" onClick={() => onDeleteClick(data)}>
            <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
          </button>
        </div>
      </td>
    </tr>
  )
}

const HomeSectionList = () => {
  const { data, isLoading } = useGetHomeSectionsQuery()
  const sections = data?.sections || []

  const { isTrue, toggle } = useToggle()
  const { isTrue: isTrueConfirmModal, toggle: confirmModalToggle } = useToggle()

  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const [loading, setLoading] = useState(false)

  const [deleteHomeSection] = useDeleteHomeSectionMutation()
  const [disableHomeSection] = useDisableHomeSectionMutation()

  const handleDelete = async (Id) => {
    setLoading(true)
    try {
      const res = await deleteHomeSection({ sectionId: Id }).unwrap()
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
      console.log(error, 'home section delete error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const handleStatus = async (section) => {
    try {
      const res = await disableHomeSection({ sectionId: section?._id, data: { disable: !section?.disable } }).unwrap()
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
      console.log(error, 'home section status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  const onAdd = () => {
    setIsUpdate(false)
    setCurrentData(null)
    toggle()
  }

  const onEdit = (row) => {
    setIsUpdate(true)
    setCurrentData(row)
    toggle()
  }

  const onDeleteClick = (row) => {
    setCurrentData(row)
    confirmModalToggle()
  }

  return (
    <>
      {isLoading || !data ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Home Sections
            </CardTitle>
            <div className="btn btn-sm btn-primary" onClick={onAdd}>
              Add Section
            </div>
          </CardHeader>
          <div>
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th style={{ width: 50 }}>S.No.</th>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Subtitle</th>
                    <th>Order</th>
                    {/* <th>Images</th> */}
                    <th>Disable</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sections?.length > 0 ? (
                    [...sections]
                      .sort((a, b) => (a?.order ?? 0) - (b?.order ?? 0))
                      .map((item, idx) => (
                        <HomeSectionRow
                          key={item?._id || idx}
                          idx={idx}
                          data={item}
                          onEdit={onEdit}
                          onDeleteClick={onDeleteClick}
                          onToggleDisable={handleStatus}
                        />
                      ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        No section found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <CardFooter className="border-top" />

          <HomeSectionForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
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

export default HomeSectionList
