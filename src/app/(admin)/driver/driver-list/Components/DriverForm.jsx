'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateDriverMutation, useUpdateDriverMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'

const DriverForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const imageRef = useRef()
  const rcImageRef = useRef()
  const dlImageRef = useRef()
  const aadharFrontRef = useRef()
  const aadharBackRef = useRef()
  const panImageRef = useRef()
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      platformCommission: '',
      image: '',
      rcImage: '',
      dlImage: '',
      aadharFront: '',
      aadharBack: '',
      panImage: '',
      aadharNumber: '',
      panNumber: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        phone: currentData?.phone || '',
        email: currentData?.email || '',
        platformCommission: currentData?.platformCommission || '',
        image: currentData?.image || '',
        rcImage: currentData?.RcImage || '',
        dlImage: currentData?.DLImage || '',
        aadharFront: currentData?.aadharImageFront || '',
        aadharBack: currentData?.aadharImageBack || '',
        panImage: currentData?.PANImage || '',
        aadharNumber: currentData?.aadharNumber || '',
        panNumber: currentData?.panNumber || '',
      })
    } else {
      reset({
        name: '',
        phone: '',
        email: '',
        platformCommission: '',
        image: '',
        rcImage: '',
        dlImage: '',
        aadharFront: '',
        aadharBack: '',
        panImage: '',
        aadharNumber: '',
        panNumber: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createDriver] = useCreateDriverMutation()
  const [updateDriver] = useUpdateDriverMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'rcImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'dlImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'aadharFront' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'aadharBack' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'panImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (
        key !== 'image' &&
        key !== 'rcImage' &&
        key !== 'dlImage' &&
        key !== 'aadharFront' &&
        key !== 'aadharBack' &&
        key !== 'panImage' &&
        data[key] !== null &&
        data[key] !== undefined
      ) {
        formData.append(key, data[key])
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updateDriver({ data: formData, driverId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            image: '',
            phone: '',
            email: '',
            platformCommission: '',
            rcImage: '',
            dlImage: '',
            aadharFront: '',
            aadharBack: '',
            panImage: '',
            aadharNumber: '',
            panNumber: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'driver update error')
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
        const res = await createDriver(formData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            image: '',
            phone: '',
            email: '',
            platformCommission: '',
            rcImage: '',
            dlImage: '',
            aadharFront: '',
            aadharBack: '',
            panImage: '',
            aadharNumber: '',
            panNumber: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'driver create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  const handleImageChange = () => {
    imageRef.current.click()
  }

  const handlercImageChange = () => {
    rcImageRef.current.click()
  }

  const handledlImageChange = () => {
    dlImageRef.current.click()
  }

  const handleaadharFrontChange = () => {
    aadharFrontRef.current.click()
  }

  const handleaadharBackChange = () => {
    aadharBackRef.current.click()
  }

  const handlepanImageChange = () => {
    panImageRef.current.click()
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Driver
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={120}
                height={120}
                src={
                  watch('image') instanceof File
                    ? URL.createObjectURL(watch('image'))
                    : watch('image') === ''
                      ? avatar1
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('image')}`
                }
                alt="avatar"
                className="rounded-circle border border-light border-3 object-fit-cover"
              />

              <Controller
                name="image"
                control={control}
                rules={{
                  validate: (value) => {
                    if (isUpdate) {
                      return value instanceof File || (typeof value === 'string' && value.length > 0) || 'Image is required'
                    }
                    return value instanceof File || 'Image is required'
                  },
                }}
                render={({ field, fieldState }) => (
                  <>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/png, image/jpeg"
                      hidden
                      ref={(el) => {
                        imageRef.current = el
                        if (field.ref) field.ref(el)
                      }}
                      onChange={(e) => {
                        const file = e.target.files && e.target.files[0]
                        field.onChange(file)
                      }}
                    />

                    <Button onClick={handleImageChange}>Upload Image</Button>

                    {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                  </>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          {/* <Col md={12}>
            <TextFormInput name="phone" required type="number" label="Phone*" control={control} />
          </Col> */}
          <Col md={12}>
            <Controller
              name="phone"
              control={control}
              rules={{
                required: 'Phone number is required',
                pattern: {
                  value: /^[6-9][0-9]{9}$/,
                  message: 'Enter a valid 10-digit mobile number',
                },
              }}
              render={({ field, fieldState }) => (
                <div>
                  <label className="form-label">Phone*</label>
                  <input
                    {...field}
                    type="tel"
                    inputMode="numeric"
                    className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                    placeholder="Enter phone number"
                    maxLength={10}
                  />
                  {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                </div>
              )}
            />
          </Col>
          <Col md={12}>
            <TextFormInput name="email" required type="email" label="Email*" control={control} />
          </Col>
          <Col md={12}>
            <Controller
              name="platformCommission"
              control={control}
              rules={{
                required: 'Driver commission is required',
                pattern: {
                  value: /^[0-9]{1,2}$/,
                  message: 'Enter a valid percentage number',
                },
              }}
              render={({ field, fieldState }) => (
                <div>
                  <label className="form-label">Driver Commission %*</label>
                  <input
                    {...field}
                    type="tel"
                    inputMode="numeric"
                    className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                    placeholder="Enter driver commission"
                    maxLength={10}
                  />
                  {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                </div>
              )}
            />
          </Col>
          <Col md={12}>
            <TextFormInput name="aadharNumber" required type="number" label="Aadhar Number*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="panNumber" required type="text" label="PAN Number*" control={control} />
          </Col>
          <Col md={12}>
            {/* <Col md={12}>
              <div className="d-flex flex-column align-items-center gap-2 mb-2">
                <Image
                  height={100}
                  width={500}
                  src={
                    watch('rcImage') instanceof File
                      ? URL.createObjectURL(watch('rcImage'))
                      : watch('rcImage') === ''
                        ? noImage
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('rcImage')}`
                  }
                  alt="avatar"
                  className="w-100 h-auto rounded-md border border-light border-3"
                />
                <Controller
                  name="rcImage"
                  control={control}
            
                    rules={{
  validate: (value) => {
    if (isUpdate) {
      return (
        value instanceof File ||
        (typeof value === 'string' && value.length > 0) ||
        'Registration Card is required'
      )
    }
    return value instanceof File || 'Registration Card is required'
  },
}}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg"
                        hidden
                        ref={(el) => {
                          rcImageRef.current = el
                          if (field.ref) field.ref(el)
                        }}
                        onChange={(e) => {
                          const file = e.target.files && e.target.files[0]
                          field.onChange(file)
                        }}
                      />
                      <Button onClick={handlercImageChange}>Upload Registration Card</Button>
                      {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                    </>
                  )}
                />
              </div>
            </Col> */}
            <Col md={12}>
              <div className="d-flex flex-column align-items-center gap-2 mb-2">
                <Image
                  height={100}
                  width={500}
                  src={
                    watch('dlImage') instanceof File
                      ? URL.createObjectURL(watch('dlImage'))
                      : watch('dlImage') === ''
                        ? noImage
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('dlImage')}`
                  }
                  alt="avatar"
                  className="w-100 h-auto rounded-md border border-light border-3"
                />
                <Controller
                  name="dlImage"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (isUpdate) {
                        return value instanceof File || (typeof value === 'string' && value.length > 0) || 'Driving Licence is required'
                      }
                      return value instanceof File || 'Driving Licence is required'
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg"
                        hidden
                        ref={(el) => {
                          dlImageRef.current = el
                          if (field.ref) field.ref(el)
                        }}
                        onChange={(e) => {
                          const file = e.target.files && e.target.files[0]
                          field.onChange(file)
                        }}
                      />
                      <Button onClick={handledlImageChange}>Upload Driving Licence</Button>
                      {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                    </>
                  )}
                />
              </div>
            </Col>
            <Col md={12}>
              <div className="d-flex flex-column align-items-center gap-2 mb-2">
                <Image
                  height={100}
                  width={500}
                  src={
                    watch('aadharFront') instanceof File
                      ? URL.createObjectURL(watch('aadharFront'))
                      : watch('aadharFront') === ''
                        ? noImage
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('aadharFront')}`
                  }
                  alt="avatar"
                  className="w-100 h-auto rounded-md border border-light border-3"
                />
                <Controller
                  name="aadharFront"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (isUpdate) {
                        return value instanceof File || (typeof value === 'string' && value.length > 0) || 'Aadhar Card Front is required'
                      }
                      return value instanceof File || 'Aadhar Card Front is required'
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg"
                        hidden
                        ref={(el) => {
                          aadharFrontRef.current = el
                          if (field.ref) field.ref(el)
                        }}
                        onChange={(e) => {
                          const file = e.target.files && e.target.files[0]
                          field.onChange(file)
                        }}
                      />
                      <Button onClick={handleaadharFrontChange}>Upload Aadhar Card Front</Button>
                      {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                    </>
                  )}
                />
              </div>
            </Col>
            <Col md={12}>
              <div className="d-flex flex-column align-items-center gap-2 mb-2">
                <Image
                  height={100}
                  width={500}
                  src={
                    watch('aadharBack') instanceof File
                      ? URL.createObjectURL(watch('aadharBack'))
                      : watch('aadharBack') === ''
                        ? noImage
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('aadharBack')}`
                  }
                  alt="avatar"
                  className="w-100 h-auto rounded-md border border-light border-3"
                />
                <Controller
                  name="aadharBack"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (isUpdate) {
                        return value instanceof File || (typeof value === 'string' && value.length > 0) || 'Aadhar Card Back is required'
                      }
                      return value instanceof File || 'Aadhar Card Back is required'
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg"
                        hidden
                        ref={(el) => {
                          aadharBackRef.current = el
                          if (field.ref) field.ref(el)
                        }}
                        onChange={(e) => {
                          const file = e.target.files && e.target.files[0]
                          field.onChange(file)
                        }}
                      />
                      <Button onClick={handleaadharBackChange}>Upload Aadhar Card Back</Button>
                      {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                    </>
                  )}
                />
              </div>
            </Col>
            <Col md={12}>
              <div className="d-flex flex-column align-items-center gap-2 mb-2">
                <Image
                  height={100}
                  width={500}
                  src={
                    watch('panImage') instanceof File
                      ? URL.createObjectURL(watch('panImage'))
                      : watch('panImage') === ''
                        ? noImage
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('panImage')}`
                  }
                  alt="avatar"
                  className="w-100 h-auto rounded-md border border-light border-3"
                />
                <Controller
                  name="panImage"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (isUpdate) {
                        return value instanceof File || (typeof value === 'string' && value.length > 0) || 'PAN Card is required'
                      }
                      return value instanceof File || 'PAN Card is required'
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/jpeg"
                        hidden
                        ref={(el) => {
                          panImageRef.current = el
                          if (field.ref) field.ref(el)
                        }}
                        onChange={(e) => {
                          const file = e.target.files && e.target.files[0]
                          field.onChange(file)
                        }}
                      />
                      <Button onClick={handlepanImageChange}>Upload PAN Card</Button>
                      {fieldState.error && <div className="text-danger small mt-1">{fieldState.error.message}</div>}
                    </>
                  )}
                />
              </div>
            </Col>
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

export default DriverForm
