'use client'

import { useState } from 'react'
import { Card, Col, FormLabel, FormText, Row } from 'react-bootstrap'
import Dropzone from 'react-dropzone'
import useFileUploader from '@/hooks/useFileUploader'
import Image from 'next/image'
import Link from 'next/link'
import IconifyIcon from '../wrappers/IconifyIcon'

const DropzoneFormInput = ({
  label,
  labelClassName,
  helpText,
  iconProps,
  showPreview,
  className,
  text,
  textClassName,
  onFileUpload,
  multiple = true,
  maxFiles = 5,
  existingImages = [],
  onRemoveImage,
}) => {
  const { selectedFiles, handleAcceptedFiles, removeFile } = useFileUploader(showPreview)
  const [existingImageList, setExistingImageList] = useState(existingImages)

  const handleRemoveExistingImage = (imageToRemove) => {
    const updated = existingImageList.filter(img => img !== imageToRemove)
    setExistingImageList(updated)
    if (onRemoveImage) {
      onRemoveImage(imageToRemove)
    }
  }

  return (
    <>
      {label && <FormLabel className={labelClassName}>{label}</FormLabel>}

      <Dropzone
        onDrop={(acceptedFiles) => {
          const files = multiple ? acceptedFiles : acceptedFiles.slice(0, 1)
          handleAcceptedFiles(files)
          if (onFileUpload) {
            multiple ? onFileUpload(files) : onFileUpload(files[0])
          }
        }}
        multiple={multiple}
        maxFiles={maxFiles}
        accept={{
          'image/*': [],
        }}>
        {({ getRootProps, getInputProps }) => (
          <>
            <div className={`dropzone dropzone-custom ${className}`}>
              <div className="dz-message" {...getRootProps()}>
                <input {...getInputProps()} />
                <IconifyIcon icon={iconProps?.icon ?? 'bx:cloud-upload'} {...iconProps} />
                <h3 className={textClassName}>{text}</h3>
                {helpText && typeof helpText === 'string' ? <FormText>{helpText}</FormText> : helpText}
              </div>
            </div>

            {/* Show existing images */}
            {existingImageList.length > 0 && (
              <div className="dz-preview mt-3">
                <h6 className="text-muted mb-2">Existing Images:</h6>
                {existingImageList.map((image, idx) => (
                  <Card className="mt-1 mb-0 shadow-none border" key={`existing-${idx}`}>
                    <div className="p-2">
                      <Row className="align-items-center">
                        <Col className="col-auto">
                          <Image
                            className="avatar-sm rounded bg-light"
                            alt={`Existing image ${idx + 1}`}
                            src={image}
                            width={40}
                            height={40}
                          />
                        </Col>
                        <Col className="ps-0">
                          <Link href="#" className="text-muted fw-bold">
                            Existing Image {idx + 1}
                          </Link>
                          <p className="mb-0 text-muted">
                            <small>Current image</small>
                          </p>
                        </Col>
                        <Col className="text-end">
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleRemoveExistingImage(image)}
                          >
                            Remove
                          </button>
                        </Col>
                      </Row>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Show new uploaded files */}
            {showPreview && selectedFiles.length > 0 && (
              <div className="dz-preview mt-3">
                <h6 className="text-muted mb-2">New Images:</h6>
                {(selectedFiles || []).map((file, idx) => {
                  const ext = file.name.substr(file.name.lastIndexOf('.') + 1)
                  return (
                    <Card className="mt-1 mb-0 shadow-none border" key={`new-${idx}-file`}>
                      <div className="p-2">
                        <Row className="align-items-center">
                          {file.preview ? (
                            <Col className="col-auto">
                              <Image data-dz-thumbnail="" className="avatar-sm rounded bg-light" alt={file.name} src={file.preview} width={40} height={40} />
                            </Col>
                          ) : (
                            <Col className="col-auto">
                              <div className="avatar-sm">
                                <span className="avatar-title bg-primary rounded">{ext.toUpperCase()}</span>
                              </div>
                            </Col>
                          )}
                          <Col className="ps-0">
                            <Link href="#" className="text-muted fw-bold">
                              {file.name}
                            </Link>
                            <p className="mb-0">
                              <strong>{file.formattedSize}</strong>
                            </p>
                          </Col>
                          <Col className="text-end">
                            <button data-dz-remove className="btn btn-sm btn-primary" onClick={() => removeFile(file)}>
                              Delete
                            </button>
                          </Col>
                        </Row>
                      </div>
                    </Card>
                  )
                })}
              </div>
            )}
          </>
        )}
      </Dropzone>
    </>
  )
}

export default DropzoneFormInput
