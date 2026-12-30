'use client'

import TextFormInput from '@/components/form/TextFormInput'
import { useCreateVehicleSubCategoryMutation, useGetCitiesQuery, useGetVehicleCategoryQuery, useUpdateVehicleSubCategoryMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Badge, Button, Col, FormControl, FormCheck, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import noImage from '@/assets/images/default.png'
import useDebounce from '@/utils/useDebounce'

const VehicleSubCategoryForm = ({ currentData, isUpdate, isTrue, toggle, categoryId, pCities }) => {
  const imageRef = useRef()
  const [loading, setLoading] = useState(false)
  const [citySearch, setCitySearch] = useState('')
  const [searchCity, setSearchCity] = useState('')
  const debounceSearchCity = useDebounce(searchCity, 500)

  const { data: categoryData } = useGetVehicleCategoryQuery({ page: 1, search: '', disable: '' })
  const { data: cityData } = useGetCitiesQuery({ page: 1, search: debounceSearchCity, disable: false, limits: 1000 })

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      vehicleCategoryId: categoryId || currentData?.vehicleCategoryId || '',
      name: '',
      baseFare: '',
      minimumPrice: '',
      minimumPriceKm: '',
      image: '',
      freeWaitingMinutes: '',
      waitingChargePerMin: '',
      cityPricing: [],
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        vehicleCategoryId: currentData?.vehicleCategoryId?._id || currentData?.vehicleCategoryId || '',
        name: currentData?.name || '',
        baseFare: currentData?.baseFare || '',
        minimumPrice: currentData?.minimumPrice || '',
        minimumPriceKm: currentData?.minimumPriceKm|| '',
        image: currentData?.image || '',
        freeWaitingMinutes: currentData?.freeWaitingMinutes || '',
        waitingChargePerMin: currentData?.waitingChargePerMin || '',
        cityPricing: currentData?.cityPricing || [],
      })
    } else {
      reset({
        vehicleCategoryId: categoryId || currentData?.vehicleCategoryId || '',
        name: '',
        baseFare: '',
        minimumPrice: '',
        minimumPriceKm: '',
        freeWaitingMinutes: '',
        waitingChargePerMin: '',
        image: '',
        cityPricing: [],
      })
    }
  }, [currentData, isUpdate, reset, isTrue, categoryId])

  const [createSubCategory] = useCreateVehicleSubCategoryMutation()
  const [updateSubCategory] = useUpdateVehicleSubCategoryMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()

    // Transform cityPricing for API
    const cityPricingArray = data.cityPricing.map((pricing) => ({
      cityId: pricing.cityId,
      baseFare: pricing.baseFare === '' ? 0 : Number(pricing.baseFare),
      minimumPrice: pricing.minimumPrice === '' ? 0 : Number(pricing.minimumPrice),
      minimumPriceKm: pricing.minimumPriceKm === '' ? 0 : Number(pricing.minimumPriceKm),
      freeWaitingMinutes: pricing.freeWaitingMinutes === '' ? 0 : Number(pricing.freeWaitingMinutes),
      waitingChargePerMin: pricing.waitingChargePerMin === '' ? 0 : Number(pricing.waitingChargePerMin),
    }))

    for (const key in data) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'cityPricing' && Array.isArray(data[key])) {
        formData.append('cityPricing', JSON.stringify(cityPricingArray))
      } else if (data[key] !== null && data[key] !== undefined && key !== 'cityPricing') {
        formData.append(key, data[key])
      }
    }

    setLoading(true)
    try {
      const res = isUpdate
        ? await updateSubCategory({ data: formData, subCategoryId: currentData?._id }).unwrap()
        : await createSubCategory(formData).unwrap()

      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        toggle()
        reset({
          vehicleCategoryId: '',
          name: '',
          baseFare: '',
          minimumPrice: '',
          minimumPriceKm: '',
          freeWaitingMinutes: '',
          waitingChargePerMin: '',
          image: '',
          cityPricing: [],
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'vehicle sub category submit error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const onChangeImage = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('image', files[0])
    }
  }

  const handleImageChange = () => {
    imageRef.current.click()
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Vehicle Sub Category
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('image') instanceof File
                    ? URL.createObjectURL(watch('image'))
                    : watch('image') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('image')}`
                }
                alt="avatar"
                className="avatar-xl rounded-circle border border-light border-3"
              />
              <input type="file" className="form-control" ref={imageRef} onChange={onChangeImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleImageChange}>Upload Image</Button>
            </div>
          </Col>

          {/* <Col md={12}>
            <Controller
              name="vehicleCategoryId"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <FormSelect {...field}>
                  <option value="">Select Vehicle Category*</option>
                  {(categoryData?.data || []).map((cat) => (
                    <option key={cat?._id} value={cat?._id}>
                      {cat?.name || '-'}
                    </option>
                  ))}
                </FormSelect>
              )}
            />
          </Col> */}

          <Col md={12}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>

          <Col md={12}>
            <TextFormInput name="baseFare" required type="number" label="Base Fare*" control={control} />
          </Col>

          <Col md={12}>
            <TextFormInput name="minimumPrice" required type="number" label="Minimum Price*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="minimumPriceKm" required type="number" label="Minimum Price Km*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="freeWaitingMinutes" required type="number" label="Free Waiting Minutes*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="waitingChargePerMin" required type="number" label="Waiting Charge Per Minute*" control={control} />
          </Col>

          <Col md={12}>
            <label htmlFor="city-pricing" className="form-label">
              City Pricing Configuration*
            </label>

            <Controller
              name="cityPricing"
              control={control}
              render={({ field }) => {
                const cityPricing = Array.isArray(field.value) ? field.value : []
                const selectedCityIds = cityPricing.map((p) => p.cityId)

                // Create city lookup map
                const cityById = Object.fromEntries((pCities || []).map((city) => [city._id, city]))

                // Filter cities for search
                let filteredCities = pCities || []
                if (citySearch?.trim()) {
                  const term = citySearch.toLowerCase().trim()
                  filteredCities = filteredCities.filter((city) => city.name.toLowerCase().includes(term))
                }

                const addCity = (city) => {
                  const newPricing = {
                    cityId: city._id,
                    cityName: city.name,
                    baseFare: watch('baseFare') || '',
                    minimumPrice: watch('minimumPrice') || '',
                    minimumPriceKm: watch('minimumPriceKm') || '',
                    freeWaitingMinutes: watch('freeWaitingMinutes') || '',
                    waitingChargePerMin: watch('waitingChargePerMin') || '',
                  }
                  field.onChange([...cityPricing, newPricing])
                }

                const removeCity = (cityId) => {
                  field.onChange(cityPricing.filter((p) => p.cityId !== cityId))
                }

                const updateCityPricing = (cityId, field_name, value) => {
                  field.onChange(cityPricing.map((p) => (p.cityId === cityId ? { ...p, [field_name]: value === '' ? '' : Number(value) || 0 } : p)))
                }

                return (
                  <div>
                    {/* Search input */}
                    <FormControl
                      type="search"
                      placeholder="Search cities to add pricing..."
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      className="mb-3"
                    />

                    {/* Selected cities with pricing */}
                    {cityPricing.length > 0 && (
                      <div className="mb-3">
                        <h6 className="mb-2">Selected Cities Pricing</h6>
                        <div className="border rounded p-3">
                          {cityPricing.map((pricing) => {
                            const city = cityById[pricing.cityId]
                            return (
                              <div key={pricing.cityId} className="mb-3 pb-3 border-bottom">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                  <h6 className="mb-0 text-primary">{city?.name || pricing.cityName || 'Unknown City'}</h6>
                                  <Button type="button" variant="outline-danger" size="sm" onClick={() => removeCity(pricing.cityId)}>
                                    Remove
                                  </Button>
                                </div>
                                <div className="row g-2">
                                  <Col md={6}>
                                    <FormLabel>Base Fare</FormLabel>
                                    <FormControl
                                      type="number"
                                      value={pricing.baseFare}
                                      onChange={(e) => updateCityPricing(pricing.cityId, 'baseFare', e.target.value)}
                                      placeholder="Enter base fare"
                                      min="0"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <FormLabel>Minimum Price</FormLabel>
                                    <FormControl
                                      type="number"
                                      value={pricing.minimumPrice}
                                      onChange={(e) => updateCityPricing(pricing.cityId, 'minimumPrice', e.target.value)}
                                      placeholder="Enter minimum price"
                                      min="0"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <FormLabel>Minimum Price Km</FormLabel>
                                    <FormControl
                                      type="number"
                                      value={pricing.minimumPriceKm}
                                      onChange={(e) => updateCityPricing(pricing.cityId, 'minimumPriceKm', e.target.value)}
                                      placeholder="Enter minimum price per km"
                                      min="0"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <FormLabel>Free Waiting Minutes</FormLabel>
                                    <FormControl
                                      type="number"
                                      value={pricing.freeWaitingMinutes}
                                      onChange={(e) => updateCityPricing(pricing.cityId, 'freeWaitingMinutes', e.target.value)}
                                      placeholder="Enter free waiting minutes"
                                      min="0"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <FormLabel>Waiting Charge Per Minute</FormLabel>
                                    <FormControl
                                      type="number"
                                      value={pricing.waitingChargePerMin}
                                      onChange={(e) => updateCityPricing(pricing.cityId, 'waitingChargePerMin', e.target.value)}
                                      placeholder="Enter waiting charge per minute"
                                      min="0"
                                    />
                                  </Col>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Available cities list */}
                    <div>
                      <h6 className="mb-2">Available Cities</h6>
                      <div className="border rounded p-2" style={{ maxHeight: 200, overflowY: 'auto' }}>
                        {filteredCities.length > 0 ? (
                          filteredCities
                            .filter((city) => !selectedCityIds.includes(city._id))
                            .map((city) => (
                              <div
                                key={city._id}
                                className="d-flex justify-content-between align-items-center p-2 border-bottom"
                                style={{ cursor: 'pointer' }}
                                onClick={() => addCity(city)}>
                                <span>{city.name}</span>
                                <Button
                                  type="button"
                                  variant="outline-primary"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    addCity(city)
                                  }}>
                                  Add Pricing
                                </Button>
                              </div>
                            ))
                        ) : (
                          <div className="text-muted small text-center p-3">
                            {citySearch ? 'No matching cities found' : 'All cities have been added'}
                          </div>
                        )}
                      </div>
                    </div>

                    {cityPricing.length === 0 && (
                      <div className="alert alert-info mt-2">Please add at least one city with pricing configuration.</div>
                    )}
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

export default VehicleSubCategoryForm
