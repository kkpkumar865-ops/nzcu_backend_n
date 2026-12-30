'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateVehicleCategoryMutation, useGetCitiesQuery, useUpdateVehicleCategoryMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Badge, Button, Col, FormCheck, FormControl, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'

import noImage from '@/assets/images/default.png'
import useDebounce from '@/utils/useDebounce'

const CategoryForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const imageRef = useRef()
  const [loading, setLoading] = useState(false)
  const [citySearch, setCitySearch] = useState('')

  const [searchCity, setSearchCity] = useState('')
  const debounceSearchCity = useDebounce(searchCity, 500)

  const { data: cityData } = useGetCitiesQuery({ page: 1, search: debounceSearchCity, disable: false, limits: 1000 })

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      name: '',
      // baseFare: '',
      // minimumPrice: '',
      image: '',
      cityIds: [],
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        // baseFare: currentData?.baseFare || '',
        // minimumPrice: currentData?.minimumPrice || '',
        image: currentData?.image || '',
        cityIds: currentData?.cityIds || [],
      })
    } else {
      reset({
        name: '',
        // baseFare: '',
        // minimumPrice: '',
        image: '',
        cityIds: [],
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCategory] = useCreateVehicleCategoryMutation()
  const [updateCategory] = useUpdateVehicleCategoryMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'cityIds' && Array.isArray(data[key])) {
        formData.append(key, JSON.stringify(data[key]))
      } else if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key])
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updateCategory({ data: formData, categoryId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', baseFare: '', minimumPrice: '', image: '', cityIds: [] })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'category update error')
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
        const res = await createCategory(formData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', baseFare: '', minimumPrice: '', image: '', cityIds: [] })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'category create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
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
          {isUpdate ? 'Edit' : 'Create'} Category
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
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          {/* <Col md={12}>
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
          </Col> */}
          <Col md={12}>
            <label htmlFor="choices-multiple-remove-button" className="form-label">
              Select Multiple Cities*
            </label>

            <Controller
              name="cityIds" // ← this field will contain array of IDs: [4, 7, 12, ...]
              control={control}
              render={({ field }) => {
                // field.value = number[]   (city IDs)
                const selectedIds = Array.isArray(field.value) ? field.value : []

                // Create helpful lookup maps
                const cityById = Object.fromEntries((cityData?.data || []).map((city) => [city._id, city]))
                const cityByName = Object.fromEntries((cityData?.data || []).map((city) => [city.name, city]))

                const selectedCities = selectedIds.map((id) => cityById[id]).filter(Boolean) // remove undefined (deleted cities etc.)

                // For search/filtering
                let filtered = cityData?.data || []
                if (citySearch?.trim()) {
                  const term = citySearch.toLowerCase().trim()
                  filtered = filtered.filter((city) => city.name.toLowerCase().includes(term))
                }

                const toggleCity = (city) => {
                  if (selectedIds.includes(city._id)) {
                    field.onChange(selectedIds.filter((id) => id !== city._id))
                  } else {
                    field.onChange([...selectedIds, city._id])
                  }
                }

                const removeCity = (cityId) => {
                  field.onChange(selectedIds.filter((id) => id !== cityId))
                }

                return (
                  <div>
                    <FormControl
                      type="search"
                      placeholder="Search cities..."
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      className="mb-2"
                    />

                    {/* Selected badges – show NAME, but remove by ID */}
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {selectedCities.length > 0 ? (
                        selectedCities.map((city) => (
                          <Badge key={city._id} bg="primary" className="d-inline-flex align-items-center gap-1">
                            <span>{city.name}</span>
                            <button
                              type="button"
                              className="btn btn-sm p-0 border-0 text-white"
                              style={{ lineHeight: 1 }}
                              onClick={() => removeCity(city._id)}>
                              ×
                            </button>
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted small">No cities selected.</span>
                      )}
                    </div>

                    {/* List of options */}
                    <div className="border rounded p-2" style={{ maxHeight: 220, overflowY: 'auto' }}>
                      {filtered.length > 0 ? (
                        filtered.map((city) => (
                          <FormCheck
                            key={city._id}
                            type="checkbox"
                            id={`city-${city._id}`}
                            label={city.name}
                            checked={selectedIds.includes(city._id)}
                            onChange={() => toggleCity(city)}
                            className="mb-1"
                          />
                        ))
                      ) : (
                        <div className="text-muted small">{citySearch ? 'No matching cities' : 'No cities found'}</div>
                      )}
                    </div>
                  </div>
                )
              }}
            />
          </Col>
          {/* <Col md={12}>
            <TextFormInput name="baseFare" required type="number" label="Base Fare*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="minimumPrice" required type="number" label="Minimum Price*" control={control} />
          </Col> */}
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

export default CategoryForm
