'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import {
  useCreatePackageMutation,
  useGetCitiesQuery,
  useGetVehicleCategoryQuery,
  useGetVehicleSubCategoryQuery,
  useUpdatePackageMutation,
} from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'
import useDebounce from '@/utils/useDebounce'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'

const PackageForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)

  const [searchCity, setSearchCity] = useState('')
  const debounceSearchCity = useDebounce(searchCity, 500)

  const [searchCategory, setSearchCategory] = useState('')
  const debounceSearchCategory = useDebounce(searchCategory, 500)

  const [searchSubCategory, setSearchSubCategory] = useState('')
  const debounceSearchSubCategory = useDebounce(searchSubCategory, 500)

  const { data: categoryData } = useGetVehicleCategoryQuery({ page: 1, search: debounceSearchCategory, disable: false })

  const { data: cityData } = useGetCitiesQuery({ page: 1, search: debounceSearchCity, disable: false })

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      categoryId: '',
      subCategoryId: '',
      cityId: '',
      name: '',
      durationHours: 1,
      includedKilometers: '',
      // pricePerHour: '',
      basePrice: '',
      extraKmRate: '',
      extraTimeRate: '',
      gracePeriodMinutes: '',
      // disabled: false,
      description: '',
      features: [],
      peakHourMultiplier: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        categoryId: currentData?.categoryId?._id || '',
        subCategoryId: currentData?.subCategoryId?._id || '',
        cityId: currentData?.cityId?._id || '',
        name: currentData?.name || '',
        durationHours: currentData?.durationHours || 1,
        includedKilometers: currentData?.includedKilometers || '',
        // pricePerHour: currentData?.pricePerHour || '',
        basePrice: currentData?.basePrice || '',
        extraKmRate: currentData?.extraKmRate || '',
        extraTimeRate: currentData?.extraTimeRate || '',
        gracePeriodMinutes: currentData?.gracePeriodMinutes || '',
        // disabled: currentData?.disabled || false,
        description: currentData?.description || '',
        features: currentData?.features || [],
        peakHourMultiplier: currentData?.peakHourMultiplier || '',
      })
    } else {
      reset({
        categoryId: '',
        subCategoryId: '',
        cityId: '',
        name: '',
        durationHours: 1,
        includedKilometers: '',
        // pricePerHour: '',
        basePrice: '',
        extraKmRate: '',
        extraTimeRate: '',
        gracePeriodMinutes: '',
        // disabled: false,
        description: '',
        features: [],
        peakHourMultiplier: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const { data: subCategoryData } = useGetVehicleSubCategoryQuery(
    {
      page: 1,
      search: debounceSearchSubCategory,
      disable: false,
      categoryId: watch('categoryId') || '',
    },
    {
      skip: !watch('categoryId'),
    },
  )

  const [createPackage] = useCreatePackageMutation()
  const [updatePackage] = useUpdatePackageMutation()

  const onSubmit = async (data) => {
    const rawData = {}
    for (const key in data) {
      if (data[key] !== null && data[key] !== undefined) {
        rawData[key] = data[key]
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updatePackage({ data: rawData, packageId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            categoryId: '',
            cityId: '',
            name: '',
            durationHours: 1,
            includedKilometers: '',
            // pricePerHour: '',
            basePrice: '',
            extraKmRate: '',
            extraTimeRate: '',
            gracePeriodMinutes: '',
            // disabled: false,
            description: '',
            features: [],
            peakHourMultiplier: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'package update error')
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
        const res = await createPackage(rawData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            categoryId: '',
            cityId: '',
            name: '',
            durationHours: 1,
            includedKilometers: '',
            // pricePerHour: '',
            basePrice: '',
            extraKmRate: '',
            extraTimeRate: '',
            gracePeriodMinutes: '',
            // disabled: false,
            description: '',
            features: [],
            peakHourMultiplier: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'package create error')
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
          {isUpdate ? 'Edit' : 'Create'} Rental Package Per Hour
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          <Col md={12}>
            <TextAreaFormInput name="description" required label="Description*" control={control} rows={5} />
          </Col>
          {/* <Col md={6}>
            <TextFormInput name="durationHours" required type="number" label="Duration (Hours)*" control={control} />
          </Col> */}
          <Col md={6}>
            <TextFormInput name="includedKilometers" required type="number" label="Included Kilometers*" control={control} />
          </Col>
          {/* <Col md={6}>
            <TextFormInput name="pricePerHour" required type="number" label="Price Per Hour*" control={control} />
          </Col> */}
          <Col md={6}>
            <TextFormInput name="basePrice" required type="number" label="Base Price*" control={control} />
          </Col>
          <Col md={6}>
            <TextFormInput name="extraKmRate" required type="number" label="Extra Km Rate*" control={control} />
          </Col>
          <Col md={6}>
            <TextFormInput name="extraTimeRate" required type="number" label="Extra Time Rate*" control={control} />
          </Col>
          <Col md={6}>
            <TextFormInput name="gracePeriodMinutes" required type="number" label="Grace Period Minutes*" control={control} />
          </Col>
          <Col md={6}>
            <TextFormInput name="peakHourMultiplier" required type="number" label="Peak Hour Multiplier*" control={control} />
          </Col>
          {/* <Col md={6}>
            <div>
              <FormLabel htmlFor="vehicleStatus-select">Select Package Status</FormLabel>
              <Controller
                name="disabled"
                control={control}
                render={({ field }) => (
                  <FormSelect id="vehicleStatus-select" {...field}>
                    <option value={false}>Active</option>
                    <option value={true}>Inactive</option>
                  </FormSelect>
                )}
              />
            </div>
          </Col> */}
          <Col lg={12}>
            <label htmlFor="features" className="form-label text-muted">
              Features
            </label>

            <Controller
              name="features"
              control={control}
              render={({ field }) => (
                <ChoicesFormInput
                  {...field}
                  value={field.value || []}
                  onChange={field.onChange}
                  allowInput
                  placeholder="Enter features"
                  className="form-control"
                  options={{
                    duplicateItemsAllowed: false,
                    removeItemButton: true,
                  }}
                />
              )}
            />
          </Col>

          <Col md={12}>
            <div>
              <FormLabel htmlFor="vehicleType-select">Search and Select Vehicle Category</FormLabel>
              <input
                type="search"
                className="form-control mb-2"
                placeholder="Search vehicle category..."
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
              />
              <Controller
                name="categoryId"
                control={control}
                render={({ field }) => (
                  <FormSelect id="categoryId-select" {...field}>
                    <option value="">Select Vehicle Category</option>
                    {categoryData?.data &&
                    categoryData.data.filter((category) => (category?.name || '').toLowerCase().includes(searchCategory.toLowerCase())).length > 0 ? (
                      categoryData.data
                        .filter((category) => (category?.name || '').toLowerCase().includes(searchCategory.toLowerCase()))
                        .map((category) => (
                          <option key={category?._id} value={category?._id}>
                            {category?.name || 'No Name'}
                          </option>
                        ))
                    ) : (
                      <option value="">No Vehicle Category Available</option>
                    )}
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="vehicleSubType-select">Search and Select Vehicle SubType</FormLabel>
              <input
                type="search"
                className="form-control mb-2"
                placeholder="Search vehicle subtypes..."
                value={searchSubCategory}
                onChange={(e) => setSearchSubCategory(e.target.value)}
              />
              <Controller
                name="subCategoryId"
                disable={!watch('categoryId')}
                control={control}
                render={({ field }) => (
                  <FormSelect id="vehicleSubType-select" {...field}>
                    <option value="">Select Vehicle SubType</option>
                    {subCategoryData?.category?.VehicleSubCategories &&
                    subCategoryData?.category?.VehicleSubCategories?.filter((category) =>
                      (category?.name || '').toLowerCase().includes(searchSubCategory.toLowerCase()),
                    ).length > 0 ? (
                      subCategoryData.category.VehicleSubCategories.filter((category) =>
                        (category?.name || '').toLowerCase().includes(searchSubCategory.toLowerCase()),
                      ).map((category) => (
                        <option key={category?._id} value={category?._id}>
                          {category?.name || 'No Name'}
                        </option>
                      ))
                    ) : (
                      <option value="">No Vehicle SubType Available</option>
                    )}
                  </FormSelect>
                )}
              />
            </div>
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

export default PackageForm
