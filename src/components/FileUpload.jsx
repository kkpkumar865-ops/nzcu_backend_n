'use client'

import { useState, useRef } from 'react'
import { Card, CardBody, CardHeader, CardTitle, Button } from 'react-bootstrap'
import Image from 'next/image'
import { Controller } from 'react-hook-form'
import noImage from '@/assets/images/default.png'

const FileUpload = ({ title, control, name, multiple = false, maxFiles = 5 }) => {
  const imageRef = useRef(null)

  const handleImageChange = () => {
    imageRef.current?.click()
  }

  const renderImageUpload = ({ field, fieldState }) => {
    const images = field.value || []

    const onChangeImage = (e) => {
      const files = Array.from(e.target.files || [])
      if (multiple) {
        // For multiple images, append to existing array
        const newImages = [...images]
        files.forEach((file) => {
          if (newImages.length < maxFiles) {
            newImages.push(file)
          }
        })
        field.onChange(newImages)
      } else {
        // For single image, replace
        field.onChange(files[0] || null)
      }
    }

    const removeImage = (index) => {
      if (multiple) {
        const newImages = images.filter((_, i) => i !== index)
        field.onChange(newImages)
      } else {
        field.onChange(null)
      }
    }

    return (
      <>
        <input
          type="file"
          className="form-control"
          accept="image/*"
          multiple={multiple}
          hidden
          ref={(el) => {
            imageRef.current = el
            if (field.ref) field.ref(el)
          }}
          onChange={onChangeImage}
        />

        <div className="d-flex flex-column align-items-center gap-3">
          {/* Image Preview */}
          {multiple ? (
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {images.length > 0 ? (
                images.map((img, index) => (
                  <div key={index} className="position-relative">
                    <Image
                      width={390}
                      height={250}
                      src={
                        img instanceof File
                          ? URL.createObjectURL(img)
                          : typeof img === 'string'
                            ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${img}`
                            : noImage
                      }
                      alt={`Product image ${index + 1}`}
                      className="rounded-md border border-light border-3"
                    />
                    <Button variant="danger" size="sm" className="position-absolute top-0 end-0 m-1" onClick={() => removeImage(index)}>
                      ×
                    </Button>
                  </div>
                ))
              ) : (
                <Image width={390} height={250} src={noImage} alt="No image" className="rounded-md border border-light border-3" />
              )}
            </div>
          ) : (
            <div className="position-relative">
              <Image
                width={300}
                height={200}
                src={
                  field.value instanceof File
                    ? URL.createObjectURL(field.value)
                    : typeof field.value === 'string' && field.value !== ''
                      ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${field.value}`
                      : noImage
                }
                alt="Product image"
                className="rounded-md border border-light border-3"
              />
              {field.value && (
                <Button variant="danger" size="sm" className="position-absolute top-0 end-0 m-1" onClick={() => removeImage()}>
                  ×
                </Button>
              )}
            </div>
          )}

          {/* Upload Button */}
          <Button onClick={handleImageChange}>
            {multiple ? `Upload Image ${images.length > 0 ? ` (${images.length}/${maxFiles})` : ''}` : 'Upload Image'}
          </Button>

          {/* Error Message */}
          {fieldState.error && <div className="text-danger small">{fieldState.error.message}</div>}
        </div>
      </>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle as={'h4'}>{title}</CardTitle>
      </CardHeader>
      <CardBody>
        <Controller
          name={name}
          control={control}
          rules={{
            validate: (value) => {
              if (multiple) {
                return Array.isArray(value) || 'Images must be an array'
              }
              return true // Single image is optional unless required
            },
          }}
          render={renderImageUpload}
        />
      </CardBody>
    </Card>
  )
}

export default FileUpload
