'use client'

import TextFormInput from '@/components/form/TextFormInput'
import { useCreateCityMutation, useUpdateCityMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import WorkingMap from '@/components/map/WorkingMap'

const CityForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)
  const [polygonCoordinates, setPolygonCoordinates] = useState([])

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      name: '',
      state: '',
      country: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        state: currentData?.state || '',
        country: currentData?.country || '',
      })
      // Set polygon coordinates if they exist (handle both formats)
      if (currentData?.location?.coordinates && Array.isArray(currentData.location.coordinates[0])) {
        let coords = currentData.location.coordinates[0].map(([lng, lat]) => ({ lat, lng }))

        // Validate that coordinates are valid numbers
        coords = coords.filter(coord =>
          typeof coord.lat === 'number' &&
          typeof coord.lng === 'number' &&
          !isNaN(coord.lat) &&
          !isNaN(coord.lng)
        )

        // Remove the closing coordinate (duplicate of first) if it exists
        if (coords.length > 0) {
          const firstCoord = coords[0]
          const lastCoord = coords[coords.length - 1]

          // Check if first and last coordinates are the same (within some tolerance)
          const areSame = Math.abs(firstCoord.lat - lastCoord.lat) < 0.000001 &&
            Math.abs(firstCoord.lng - lastCoord.lng) < 0.000001

          if (areSame && coords.length > 3) {
            coords = coords.slice(0, -1) // Remove the last coordinate
          }
        }

        setPolygonCoordinates(coords)
      } else if (currentData?.polygon) {
        // If polygon is already in the right format
        if (Array.isArray(currentData.polygon)) {
          setPolygonCoordinates(currentData.polygon)
        }
      } else {
        setPolygonCoordinates([])
      }
    } else {
      reset({
        name: '',
        state: '',
        country: '',
      })
      setPolygonCoordinates([])
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCity] = useCreateCityMutation()
  const [updateCity] = useUpdateCityMutation()

  const onSubmit = async (data) => {
    // Ensure polygon is closed by always adding first coordinate to the end
    let coordinates = polygonCoordinates.length > 0
      ? [...polygonCoordinates.map((c) => [c.lng, c.lat])]
      : []

    if (coordinates.length > 0) {
      // Always close the polygon by adding the first coordinate to the end
      const firstCoord = coordinates[0]
      coordinates.push([firstCoord[0], firstCoord[1]])
    }

    const payload = {
      name: data.name,
      state: data.state,
      country: data.country,
      location: {
        type: 'Polygon',
        coordinates: coordinates.length > 0 ? [coordinates] : [],
      },
    }
    if (isUpdate) {
      setLoading(true)
      try {
        const res = await updateCity({ data: payload, cityId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            state: '',
            country: '',
          })
          setPolygonCoordinates([])
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'city update error')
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
        const res = await createCity(payload).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            state: '',
            country: '',
          })
          setPolygonCoordinates([])
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'city create error')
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
          {isUpdate ? 'Edit' : 'Create'} City
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="country" required type="text" label="Country*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="state" required type="text" label="State*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="City*" control={control} />
          </Col>
          <Col md={12}>
            <FormLabel className="form-label">City Boundary*</FormLabel>
            <WorkingMap
              onPolygonComplete={setPolygonCoordinates}
              initialPolygon={polygonCoordinates}
              country={watch('country')}
              state={watch('state')}
              city={watch('name')}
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

export default CityForm
