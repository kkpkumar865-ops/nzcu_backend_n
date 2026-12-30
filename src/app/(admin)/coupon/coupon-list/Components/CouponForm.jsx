'use client'

import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateCouponMutation, useGetCitiesQuery, useUpdateCouponMutation } from '@/lib/api'
import { formatDateForInput } from '@/utils/date'
import useDebounce from '@/utils/useDebounce'
import React, { useEffect, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const CouponForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)

  const [searchCity, setSearchCity] = useState('')
  const debounceSearchCity = useDebounce(searchCity, 500)

  const { data: cityData } = useGetCitiesQuery({ page: 1, search: debounceSearchCity, disable: false })

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      code: '',
      discountInPercentage: '',
      maxDiscountAmount: '',
      startDate: '',
      expiryDate: '',
      description: '',
      flatDiscountAmount: '',
      minAmount: '',
      userType: 'All',
      category: 'All',
      discountType: 'Percentage',
      disabled: false,
      cityId: '',
      allowedTimes: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        code: currentData?.code || '',
        discountInPercentage: currentData?.discountInPercentage || '',
        maxDiscountAmount: currentData?.maxDiscountAmount || '',
        startDate: currentData?.startDate ? formatDateForInput(currentData?.startDate) : '',
        expiryDate: currentData?.expiryDate ? formatDateForInput(currentData?.expiryDate) : '',
        description: currentData?.description || '',
        flatDiscountAmount: currentData?.flatDiscountAmount || '',
        minAmount: currentData?.minAmount || '',
        userType: currentData?.userType || 'All',
        category: currentData?.category || 'All',
        discountType: currentData?.discountInPercentage ? 'Percentage' : 'Amount',
        disabled: currentData?.disabled || false,
        cityId: currentData?.cityId?._id,
        allowedTimes: currentData?.allowedTimes || '',
      })
    } else {
      reset({
        code: '',
        discountInPercentage: '',
        maxDiscountAmount: '',
        startDate: '',
        expiryDate: '',
        description: '',
        flatDiscountAmount: '',
        minAmount: '',
        userType: 'All',
        category: 'All',
        discountType: 'Percentage',
        disabled: false,
        // cityId: '',
        allowedTimes: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCoupon] = useCreateCouponMutation()
  const [updateCoupon] = useUpdateCouponMutation()

  const onSubmit = async (data) => {
    if (isUpdate) {
      setLoading(true)
      try {
        const res = await updateCoupon({ data: data, couponId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            code: '',
            discountInPercentage: '',
            maxDiscountAmount: '',
            startDate: '',
            expiryDate: '',
            description: '',
            flatDiscountAmount: '',
            minAmount: '',
            userType: 'All',
            category: 'All',
            discountType: 'Percentage',
            disabled: false,
            // cityId: '',
            allowedTimes: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'coupon update error')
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
        const res = await createCoupon(data).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            code: '',
            discountInPercentage: '',
            maxDiscountAmount: '',
            startDate: '',
            expiryDate: '',
            description: '',
            flatDiscountAmount: '',
            minAmount: '',
            userType: 'All',
            category: 'All',
            discountType: 'Percentage',
            disabled: false,
            // cityId: '',
            allowedTimes: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'coupon create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const startDateValue = watch('startDate')
  const nextDay = startDateValue ? new Date(startDateValue).toISOString().split('T')[0] : today

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Coupon
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="code" required type="text" label="Coupon Code*" control={control} />
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="cityId-select">Search and Select City</FormLabel>
              <input
                type="search"
                className="form-control mb-2"
                placeholder="Search city..."
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
              <Controller
                name="cityId"
                control={control}
                render={({ field }) => (
                  <FormSelect id="cityId-select" {...field}>
                    <option value="">Select City</option>
                    {cityData?.data &&
                    cityData.data.filter((city) => (city?.name || '').toLowerCase().includes(searchCity.toLowerCase())).length > 0 ? (
                      cityData?.data
                        .filter((city) => (city?.name || '').toLowerCase().includes(searchCity.toLowerCase()))
                        .map((city) => (
                          <option key={city?._id} value={city?._id}>
                            {city?.name || 'No Name'}
                          </option>
                        ))
                    ) : (
                      <option value="">No City Available</option>
                    )}
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="category-select">Choose Coupon For</FormLabel>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <FormSelect id="category-select" {...field}>
                    <option value="All">All</option>
                    <option value="Ride">Ride</option>
                    <option value="Wallet">Wallet</option>
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="userType-select">Choose User Type</FormLabel>
              <Controller
                name="userType"
                control={control}
                render={({ field }) => (
                  <FormSelect id="userType-select" {...field}>
                    <option value="All">All</option>
                    <option value="User">User</option>
                    <option value="Driver">Driver</option>
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="discountType-select">Choose Discount</FormLabel>
              <Controller
                name="discountType"
                control={control}
                render={({ field }) => (
                  <FormSelect id="discountType-select" {...field}>
                    <option value="Percentage">Percentage</option>
                    <option value="Amount">Amount</option>
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          {watch('discountType') === 'Percentage' ? (
            <Col md={12}>
              <TextFormInput name="discountInPercentage" required type="number" label="Discount In Percentage*" control={control} />
            </Col>
          ) : null}

          {watch('discountType') === 'Amount' ? (
            <Col md={12}>
              <TextFormInput name="flatDiscountAmount" required type="number" label="Flat Discount Amount*" control={control} />
            </Col>
          ) : null}
          <Col md={12}>
            <TextFormInput name="minAmount" required type="number" label="Min Discount Amount*" control={control} />
          </Col>
          {watch('discountType') === 'Percentage' ? (
          <Col md={12}>
            <TextFormInput name="maxDiscountAmount" required type="number" label="Max Discount Amount*" control={control} />
          </Col>):null}
          <Col md={12}>
            <TextFormInput name="allowedTimes" required type="number" label="No. of Allowed Times*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="startDate" required type="date" label="Start Date*" control={control} min={today} />
          </Col>
          <Col md={12}>
            <TextFormInput
              name="expiryDate"
              required
              type="date"
              label="Expiry Date*"
              disabled={watch('startDate') === '' ? true : false}
              min={watch('startDate') || nextDay}
              control={control}
            />
          </Col>
          <Col md={12}>
            <TextAreaFormInput name="description" required label="Description*" control={control} rows={5} />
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

export default CouponForm
