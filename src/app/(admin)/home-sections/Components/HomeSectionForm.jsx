'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import FileUpload from '@/components/FileUpload'
import { useCreateHomeSectionMutation, useUpdateHomeSectionMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const sectionTypeOptions = ['hero', 'banner', 'category', 'featured', 'testimonial', 'custom', 'video', 'text', 'imageGrid']

const HomeSectionForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      sectionType: sectionTypeOptions[0],
      title: '',
      subtitle: '',
      description: '',
      order: '',
      images: [],
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        sectionType: currentData?.sectionType || sectionTypeOptions[0],
        title: currentData?.title || '',
        subtitle: currentData?.subtitle || '',
        description: currentData?.description || '',
        order: currentData?.order ?? '',
        images: Array.isArray(currentData?.images) ? currentData.images : [],
      })
    } else {
      reset({
        sectionType: sectionTypeOptions[0],
        title: '',
        subtitle: '',
        description: '',
        order: '',
        images: [],
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createHomeSection] = useCreateHomeSectionMutation()
  const [updateHomeSection] = useUpdateHomeSectionMutation()

  const onSubmit = async (formValues) => {
    const formData = new FormData();

    // Add all form fields
    Object.keys(formValues).forEach(key => {
      if (key === 'images') {
        // Handle images array - both new files and existing URLs
        formValues.images.forEach((image, index) => {
          if (image instanceof File) {
            formData.append('images', image);
          } else if (typeof image === 'string') {
            formData.append('existingImages', image);
          }
        });
      } else if (formValues[key] !== null && formValues[key] !== undefined && formValues[key] !== '') {
        formData.append(key, formValues[key]);
      }
    });

    // Validate order
    const order = Number(formValues?.order);
    if (!order || Number.isNaN(order)) {
      toast.error('Order is required and must be a number', {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
      return
    }

    setLoading(true)
    try {
      const res = isUpdate
        ? await updateHomeSection({ data: formData, sectionId: currentData?._id }).unwrap()
        : await createHomeSection(formData).unwrap()

      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        toggle()
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'home section save error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Section
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="sectionType-select">Section Type</FormLabel>
              <Controller
                name="sectionType"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <FormSelect id="sectionType-select" {...field}>
                    {sectionTypeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </FormSelect>
                )}
              />
            </div>
          </Col>

          <Col md={12}>
            <TextFormInput name="title" required type="text" label="Title*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="subtitle" type="text" label="Subtitle" control={control} />
          </Col>
          <Col md={12}>
            <TextAreaFormInput name="description" type="text" label="Description" control={control} rows={4} />
          </Col>
          <Col md={12}>
            <TextFormInput name="order" required type="number" label="Order*" control={control} />
          </Col>
          <Col md={12}>
            <FileUpload
              title="Section Image"
              control={control}
              name="images"
              multiple={true}
              maxFiles={1}
            />
          </Col>

          <ModalFooter>
            <Button type="button" variant="secondary" onClick={toggle} disabled={loading}>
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

export default HomeSectionForm
