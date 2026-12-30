'use client'

import TextFormInput from '@/components/form/TextFormInput'
import { useCreateAdminSubAdminMutation, useUpdateAdminSubAdminMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Badge, Button, Col, FormCheck, FormControl, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const permissionOptions = [
  'Users',
  'SubAdmins',
  'HomeSections',
  'Cities',
  'VehicleCategories',
  'Vehicles',
  'Drivers',
  'Packages', 
  'Coupons',
  'Transactions',
  'Orders',
  'Notifications',
  'Faq',
  'Company',
]

const SubAdminForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)
  const [permissionSearch, setPermissionSearch] = useState('')

  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
      permissions: [],
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name,
        email: currentData?.email,
        password: '',
        // password: currentData?.password,
        phone: currentData?.phone || '',
        permissions: currentData?.permissions || [],
      })
    } else {
      reset({
        name: '',
        email: '',
        password: '',
        phone: '',
        permissions: [],
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createSubAdmin] = useCreateAdminSubAdminMutation()
  const [updateSubAdmin] = useUpdateAdminSubAdminMutation()

  const onSubmit = async (data) => {
    if (isUpdate) {
      setLoading(true)
      try {
        const rawData = {}
        for (const key in data) {
          if (data[key] !== null && data[key] !== undefined) {
            rawData[key] = data[key]
          }
        }

        const res = await updateSubAdmin({ data: rawData, subadminId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', email: '', password: '', phone: '', permissions: [] })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'subadmin update error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    } else {
      setLoading(true)
      try {
        const rawData = {}
        for (const key in data) {
          if (data[key] !== null && data[key] !== undefined) {
            rawData[key] = data[key]
          }
        }

        const res = await createSubAdmin(rawData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', email: '', password: '', phone: '', permissions: [] })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'subadmin create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Sub Admin
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12} mt={8}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="email" required type="email" label="Email*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="phone" required type="text" label="Phone*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="password" required={!isUpdate} type="text" label="Password" control={control} />
          </Col>
          <Col md={12}>
            <label htmlFor="choices-multiple-remove-button" className="form-label">
              Permissions*
            </label>
            <Controller
              name="permissions"
              control={control}
              render={({ field }) => {
                const selected = Array.isArray(field.value) ? field.value : []
                const filtered = permissionOptions.filter((p) => p.toLowerCase().includes(permissionSearch.toLowerCase()))

                const togglePermission = (perm) => {
                  if (selected.includes(perm)) {
                    field.onChange(selected.filter((x) => x !== perm))
                  } else {
                    field.onChange([...selected, perm])
                  }
                }

                const removePermission = (perm) => {
                  field.onChange(selected.filter((x) => x !== perm))
                }

                return (
                  <div>
                    <FormControl
                      type="search"
                      placeholder="Search permissions..."
                      value={permissionSearch}
                      onChange={(e) => setPermissionSearch(e.target.value)}
                      className="mb-2"
                    />

                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {selected.length > 0 ? (
                        selected.map((perm) => (
                          <Badge key={perm} bg="primary" className="d-inline-flex align-items-center gap-1">
                            <span>{perm}</span>
                            <button
                              type="button"
                              className="btn btn-sm p-0 border-0 text-white"
                              style={{ lineHeight: 1 }}
                              onClick={() => removePermission(perm)}>
                              ×
                            </button>
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted small">No permissions selected.</span>
                      )}
                    </div>

                    <div
                      className="border rounded p-2"
                      style={{ maxHeight: 220, overflowY: 'auto' }}>
                      {filtered.length > 0 ? (
                        filtered.map((perm) => (
                          <FormCheck
                            key={perm}
                            type="checkbox"
                            id={`perm-${perm}`}
                            label={perm}
                            checked={selected.includes(perm)}
                            onChange={() => togglePermission(perm)}
                            className="mb-1"
                          />
                        ))
                      ) : (
                        <div className="text-muted small">No permissions found.</div>
                      )}
                    </div>
                  </div>
                )
              }}
            />
          </Col>
          <ModalFooter>
            <Button type="button" variant="secondary" onClick={toggle}>
              Close
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              Save
            </Button>
          </ModalFooter>
        </form>
      </ModalBody>
    </Modal>
  )
}

export default SubAdminForm
