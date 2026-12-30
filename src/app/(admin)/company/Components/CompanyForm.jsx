'use client'

import React, { useEffect, useRef, useState } from 'react'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Badge, Button, Card, CardBody, CardHeader, CardTitle, Col, FormLabel, FormSelect, Row, Spinner } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useGetCompanyQuery, useUpdateCompanyMutation } from '@/lib/api'
import ReactQuill from 'react-quill'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'

// styles
import 'react-quill/dist/quill.snow.css'
import 'react-quill/dist/quill.bubble.css'
import ComponentContainerCard from '@/components/ComponentContainerCard'
import DropzoneFormInput from '@/components/form/DropzoneFormInput'
import Image from 'next/image'

const CompanyForm = () => {
  const iconRef = useRef()
  const favRef = useRef()
  const [loading, setLoading] = useState(false)

  const { data: companyData, isLoading } = useGetCompanyQuery()

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      logo: null,
      favIcon: null,
      companyName: '',
      website: '',
      supportEmail: '',
      address: '',
      contactNumber: '',
      whatsappNumber: '',
      timings: '',
      driverCommision: '',
      googlePlayStoreAppLink: '',
      driverFindRadiusKm: '',
      refferalAmount: '',
      newOrderRequestTimeout: '',
      agreement: '',
      // weatherMultipliers: {
      //   CLEAR: 100,
      //   CLOUDS: 100,
      //   RAIN: 100,
      //   SNOW: 100,
      //   THUNDERSTORM: 100,
      //   FOG: 100,
      //   DEFAULT: 100,
      // },
      // trafficMultipliers: {
      //   LOW: 100,
      //   MODERATE: 100,
      //   HEAVY: 100,
      //   SEVERE: 100,
      //   DEFAULT: 100,
      // },
      cancellationCompensation: {
        tiers: {
          tier1: {
            maxKm: 1,
            amount: 20,
          },
          tier2: {
            maxKm: 4,
            amount: 40,
          },
          tier3: {
            minKm: 4,
            amount: 60,
          },
        },
      },
      privacyPolicy: '',
      termAndCondition: '',
      aboutUs: '',
      helpandSupport: '',
    },
  })

  useEffect(() => {
    if (companyData) {
      reset({
        logo: companyData?.data?.logo,
        favIcon: companyData?.data?.favIcon,
        companyName: companyData?.data?.companyName,
        website: companyData?.data?.website,
        contactNumber: companyData?.data?.contactNumber,
        whatsappNumber: companyData?.data?.whatsappNumber,
        supportEmail: companyData?.data?.supportEmail,
        address: companyData?.data?.address,
        timing: companyData?.data?.timing,
        driverCommision: companyData?.data?.driverCommision,
        googlePlayStoreAppLink: companyData?.data?.googlePlayStoreAppLink || '',
        driverFindRadiusKm: companyData?.data?.driverFindRadiusKm || '',
        refferalAmount: companyData?.data?.refferalAmount || '',
        newOrderRequestTimeout: companyData?.data?.newOrderRequestTimeout || '',
        privacyPolicy: companyData?.data?.privacyPolicy,
        termAndCondition: companyData?.data?.termAndCondition,
        aboutUs: companyData?.data?.aboutUs,
        helpandSupport: companyData?.data?.helpandSupport,
        agreement: companyData?.data?.agreement,

        // ── Important ────────────────────────────────
        // weatherMultipliers: companyData.data.weatherMultipliers,
        // trafficMultipliers: companyData.data.trafficMultipliers,
        cancellationCompensation: companyData.data.cancellationCompensation,
      })
    } else {
      reset({
        logo: null,
        favIcon: null,
        companyName: '',
        website: '',
        supportEmail: '',
        address: '',
        contactNumber: '',
        whatsappNumber: '',
        timing: '',
        driverCommision: '',
        googlePlayStoreAppLink: '',
        driverFindRadiusKm: '',
        refferalAmount: '',
        newOrderRequestTimeout: '',
        privacyPolicy: '',
        termAndCondition: '',
        aboutUs: '',
        helpandSupport: '',
        agreement: '',
        // ── Important ────────────────────────────────
        // weatherMultipliers: {
        //   CLEAR: 0,
        //   CLOUDS: 0,
        //   RAIN: 0,
        //   SNOW: 0,
        //   THUNDERSTORM: 0,
        //   FOG: 0,
        //   DEFAULT: 0,
        // },
        // trafficMultipliers: {
        //   LOW: 0,
        //   MODERATE: 0,
        //   HEAVY: 0,
        //   SEVERE: 0,
        //   DEFAULT: 0,
        // },
        cancellationCompensation: {
          tiers: {
            tier1: {
              maxKm: 1,
              amount: 20,
            },
            tier2: {
              maxKm: 4,
              amount: 40,
            },
            tier3: {
              minKm: 4,
              amount: 60,
            },
          },
        },
      })
    }
  }, [companyData, reset])

  const onChangeIcon = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('logo', files[0])
    }
  }

  const handleIconChange = () => {
    iconRef.current.click()
  }

  const onChangeFavicon = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('favIcon', files[0])
    }
  }

  const handleFavChange = () => {
    favRef.current.click()
  }

  const [updateCompany] = useUpdateCompanyMutation()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const formData = new FormData()
      // ── Process all fields ────────────────────────────────────────
      for (const key in data) {
        const value = data[key]

        // Logo & favicon – already correct
        if (key === 'logo' && value instanceof File) {
          formData.append(key, value)
          continue
        }
        if (key === 'favIcon' && value instanceof File) {
          formData.append(key, value)
          continue
        }

        // ── Special handling for agreement ───────────────────────────
        if (key === 'agreement') {
          if (value instanceof FileList && value.length > 0) {
            // New file was selected → send only the first file
            formData.append('agreement', value[0])
          }
          // Important: if no new file → DO NOT append anything
          // Backend should keep existing file when field is missing
          continue
        }

        // Skip nested objects (handled separately)
        if (key === 'weatherMultipliers' || key === 'trafficMultipliers' || key === 'cancellationCompensation') {
          continue
        }

        // Normal fields (strings, numbers, etc)
        if (value != null && value !== '') {
          formData.append(key, value)
        }
      }

      // Handle nested weatherMultipliers
      // if (data.weatherMultipliers) {
      //   Object.entries(data.weatherMultipliers).forEach(([condition, value]) => {
      //     formData.append(`weatherMultipliers[${condition}]`, value.toString())
      //   })
      // }

      // Handle nested trafficMultipliers
      // if (data.trafficMultipliers) {
      //   Object.entries(data.trafficMultipliers).forEach(([level, value]) => {
      //     formData.append(`trafficMultipliers[${level}]`, value.toString())
      //   })
      // }

      // Handle nested cancellationCompensation tiers (fixed tier1, tier2, tier3)
      if (data.cancellationCompensation && data.cancellationCompensation.tiers) {
        Object.entries(data.cancellationCompensation.tiers).forEach(([tierKey, tierObj]) => {
          Object.entries(tierObj).forEach(([prop, val]) => {
            // e.g. cancellationCompensation[tiers][tier1][maxKm]
            formData.append(`cancellationCompensation[tiers][${tierKey}][${prop}]`, val != null ? val.toString() : '')
          })
        })
      }

      const res = await updateCompany({ data: formData, companyId: companyData?.data?._id }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        reset({
          logo: null,
          favIcon: null,
          companyName: '',
          website: '',
          supportEmail: '',
          address: '',
          contactNumber: '',
          whatsappNumber: '',
          timing: '',
          driverCommision: '',
          googlePlayStoreAppLink: '',
          driverFindRadiusKm: '',
          refferalAmount: '',
          newOrderRequestTimeout: '',
          privacyPolicy: '',
          termAndCondition: '',
          aboutUs: '',
          helpandSupport: '',
          agreement: '',
          // weatherMultipliers: {
          //   CLEAR: 0,
          //   CLOUDS: 0,
          //   RAIN: 0,
          //   SNOW: 0,
          //   THUNDERSTORM: 0,
          //   FOG: 0,
          //   DEFAULT: 0,
          // },
          // trafficMultipliers: {
          //   LOW: 0,
          //   MODERATE: 0,
          //   HEAVY: 0,
          //   SEVERE: 0,
          //   DEFAULT: 0,
          // },
          cancellationCompensation: {
            tiers: {
              tier1: {
                maxKm: 1,
                amount: 20,
              },
              tier2: {
                maxKm: 4,
                amount: 40,
              },
              tier3: {
                minKm: 4,
                amount: 60,
              },
            },
          },
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'company update error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const modules = {
    toolbar: [
      [
        {
          font: [],
        },
        {
          size: [],
        },
      ],
      ['bold', 'italic', 'underline', 'strike'],
      [
        {
          color: [],
        },
        {
          background: [],
        },
      ],
      [
        {
          script: 'super',
        },
        {
          script: 'sub',
        },
      ],
      [
        {
          header: [false, 1, 2, 3, 4, 5, 6],
        },
        'blockquote',
        'code-block',
      ],
      [
        {
          list: 'ordered',
        },
        {
          list: 'bullet',
        },
        {
          indent: '-1',
        },
        {
          indent: '+1',
        },
      ],
      [
        'direction',
        {
          align: [],
        },
      ],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  }

  return (
    <Row>
      {isLoading || !companyData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Col lg={12}>
          <Card>
            <CardHeader>
              <CardTitle as={'h4'} className="d-flex align-items-center gap-1">
                <IconifyIcon icon="solar:settings-bold-duotone" className="text-primary fs-20" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row>
                <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
                  <Col md={6}>
                    <div className="d-flex flex-column align-items-center gap-2 mb-2">
                      <Image
                        width={100}
                        height={100}
                        src={
                          watch('logo') instanceof File
                            ? URL.createObjectURL(watch('logo'))
                            : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('logo')}` || avatar1
                        }
                        alt="avatar"
                        className="avatar-xl rounded-circle border border-light border-3"
                      />
                      <input type="file" className="form-control" ref={iconRef} onChange={onChangeIcon} accept="image/png, image/jpeg" hidden />
                      <Button onClick={handleIconChange}>Upload Logo</Button>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex flex-column align-items-center gap-2 mb-2">
                      <Image
                        width={100}
                        height={100}
                        src={
                          watch('favIcon') instanceof File
                            ? URL.createObjectURL(watch('favIcon'))
                            : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('favIcon')}` || avatar1
                        }
                        alt="avatar"
                        className="avatar-xl rounded-circle border border-light border-3"
                      />
                      <input type="file" className="form-control" ref={favRef} onChange={onChangeFavicon} accept="image/png, image/jpeg" hidden />
                      <Button onClick={handleFavChange}>Upload favIcon</Button>
                    </div>
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="companyName" required type="text" label="Company Name" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="website" required type="text" label="Website" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="supportEmail" required type="email" label="Email" control={control} />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="contactNumber"
                      control={control}
                      rules={{
                        required: 'Contact number is required',
                        pattern: {
                          value: /^[6-9][0-9]{9}$/,
                          message: 'Enter a valid 10-digit mobile number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">Contact*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter contact number"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="whatsappNumber"
                      control={control}
                      rules={{
                        required: 'Whatsapp number is required',
                        pattern: {
                          value: /^[6-9][0-9]{9}$/,
                          message: 'Enter a valid 10-digit whatsapp number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">Whatsapp*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter whatsapp number"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="address" required type="text" label="Address" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="timing" required type="text" label="Timing" control={control} />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="driverCommision"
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
                  <Col md={6}>
                    <Controller
                      name="refferalAmount"
                      control={control}
                      rules={{
                        required: 'Refferal amount is required',
                        pattern: {
                          value: /^[0-9]{1,2}$/,
                          message: 'Enter a valid percentage number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">Refferal Amount*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter refferal amount"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="driverFindRadiusKm"
                      control={control}
                      rules={{
                        required: 'Driver find radius is required',
                        pattern: {
                          value: /^[0-9]{1,2}$/,
                          message: 'Enter a valid percentage number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">Driver Find Radius (Km)*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter driver find radius in km"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="newOrderRequestTimeout"
                      control={control}
                      rules={{
                        required: 'New order request timeout is required',
                        pattern: {
                          value: /^[0-9]{1,2}$/,
                          message: 'Enter a valid percentage number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">New Order Request Timeout (Seconds)*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter new order request timeout in seconds"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="googlePlayStoreAppLink" required type="text" label="Google Play Store App Link" control={control} />
                  </Col>
                  <Col md={6}>
                    <Controller
                      name="agreement"
                      control={control}
                      // rules={{
                      //   required: !watch('agreement') && !companyData?.data?.agreement ? 'Agreement document (PDF) is required' : false, // ← only require if neither existing nor new file
                      //   validate: (files) => {
                      //     if (!files || files.length === 0) {
                      //       // If there's already an existing file from API, it's okay to submit without new upload
                      //       if (companyData?.data?.agreement) return true
                      //       return 'Please select a PDF file'
                      //     }

                      //     const file = files[0]
                      //     const validType = file?.type === 'application/pdf'
                      //     const validExt = file?.name?.toLowerCase()?.endsWith('.pdf')

                      //     if (!validType && !validExt) {
                      //       return 'Only PDF files are allowed'
                      //     }

                      //     // Optional: max 5MB
                      //     // if (file.size > 5 * 1024 * 1024) return 'File is too large (max 5MB)';

                      //     return true
                      //   },
                      // }}
                      rules={{
                        validate: (files) => {
                          // OPTIONAL FIELD
                          if (!files || !(files instanceof FileList) || files.length === 0) {
                            return true
                          }

                          const file = files[0]

                          if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
                            return 'Only PDF files are allowed'
                          }

                          return true
                        },
                      }}
                      render={({ field: { onChange, onBlur, ref, value }, fieldState }) => {
                        const existingFileName = companyData?.data?.agreement // e.g. "CorequestCabBooking/agreement-1769599649488.pdf"
                        const hasExisting = !!existingFileName
                        const hasNewFile = value && value.length > 0

                        return (
                          <div className="mb-3">
                            <label className="form-label">Agreement Document (PDF only)*</label>

                            {/* 1. Show existing file from API (if no new file selected) */}
                            {hasExisting && !hasNewFile && (
                              <div className="mb-2 small">
                                Current file:{' '}
                                <strong>
                                  {existingFileName.split('/').pop() || existingFileName} {/* show only filename, not full path */}
                                </strong>
                                {/* Optional: make it clickable if you have public URL */}
                                {/* <a
                href={`${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/${existingFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ms-2 text-primary"
              >
                View PDF
              </a> */}
                              </div>
                            )}

                            {/* 2. File input */}
                            <input
                              type="file"
                              accept="application/pdf,.pdf"
                              className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                              onChange={(e) => {
                                const files = e.target.files
                                onChange(files) // send FileList to react-hook-form
                                // Optional: clear existing filename visual if new file picked
                              }}
                              onBlur={onBlur}
                              ref={ref}
                            />

                            {/* 3. Show newly selected file name (overrides existing) */}
                            {hasNewFile && (
                              <div className="mt-2 small text-success">
                                {value[0]?.name ? `New file selected` : 'Old Selected file'}: <strong>{value[0]?.name ?? value}</strong>
                                {/* Optional: size */}
                                {/* <span className="ms-2 text-muted">
                ({(value[0].size / 1024 / 1024).toFixed(2)} MB)
              </span> */}
                              </div>
                            )}

                            {fieldState.error && <div className="invalid-feedback d-block">{fieldState.error.message}</div>}
                          </div>
                        )
                      }}
                    />
                  </Col>

                  {/* weather charge  */}
                  {/* <Col md={6}>
                    <Controller
                      name="DEFAULT"
                      control={control}
                      rules={{
                        required: 'Default Weather Charge is required',
                        pattern: {
                          value: /^[0-9]{1,2}$/,
                          message: 'Enter a valid number',
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="form-label">Default Weather Charge*</label>
                          <input
                            {...field}
                            type="tel"
                            inputMode="numeric"
                            className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                            placeholder="Enter default weather charge"
                            maxLength={10}
                          />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col> */}
                  {/* <Col md={12} className="d-flex justify-content-center align-items-center py-2">
                    <Badge variant="secondary" className="fs-5">
                      Weather Charges in %
                    </Badge>
                  </Col>
                  {['CLEAR', 'CLOUDS', 'RAIN', 'SNOW', 'THUNDERSTORM', 'FOG', 'DEFAULT'].map((key) => (
                    <Col md={6} lg={4} key={key}>
                      <Controller
                        name={`weatherMultipliers.${key}`}
                        control={control}
                        rules={{
                          required: `${key} multiplier is required`,
                          pattern: {
                            value: /^[0-9]+$/,
                            message: 'Only whole numbers allowed (no decimals)',
                          },
                          min: { value: 10, message: 'Minimum 10%' },
                          max: { value: 100, message: 'Maximum 100%' },
                        }}
                        render={({ field, fieldState }) => (
                          <div className="mb-3">
                            <FormLabel>{key}</FormLabel>
                            <input
                              {...field}
                              type="number"
                              step="1" // ← prevents decimal input on most browsers
                              min="10"
                              max="100"
                              className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                              placeholder="e.g. 85"
                              onWheel={(e) => e.target.blur()} // optional: prevents mouse wheel changing value
                            />
                            {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                          </div>
                        )}
                      />
                    </Col>
                  ))} */}

                  {/* cancellation compensation (fixed tiers) */}
                  <Col md={12} className="d-flex justify-content-center align-items-center py-2">
                    <Badge variant="secondary" className="fs-5">
                      Cancellation Compensation
                    </Badge>
                  </Col>

                  {/* Tier 1 */}
                  <Col md={4}>
                    <Controller
                      name={`cancellationCompensation.tiers.tier1.maxKm`}
                      control={control}
                      rules={{
                        required: 'Tier1 maxKm is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 1 - Max Km</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />

                    <Controller
                      name={`cancellationCompensation.tiers.tier1.amount`}
                      control={control}
                      rules={{
                        required: 'Tier1 amount is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 1 - Amount</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>

                  {/* Tier 2 */}
                  <Col md={4}>
                    <Controller
                      name={`cancellationCompensation.tiers.tier2.maxKm`}
                      control={control}
                      rules={{
                        required: 'Tier2 maxKm is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 2 - Max Km</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />

                    <Controller
                      name={`cancellationCompensation.tiers.tier2.amount`}
                      control={control}
                      rules={{
                        required: 'Tier2 amount is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 2 - Amount</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>

                  {/* Tier 3 */}
                  <Col md={4}>
                    <Controller
                      name={`cancellationCompensation.tiers.tier3.minKm`}
                      control={control}
                      rules={{
                        required: 'Tier3 minKm is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 3 - Min Km</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />

                    <Controller
                      name={`cancellationCompensation.tiers.tier3.amount`}
                      control={control}
                      rules={{
                        required: 'Tier3 amount is required',
                        pattern: { value: /^[0-9]+$/, message: 'Only whole numbers allowed' },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="mb-3">
                          <FormLabel>Tier 3 - Amount</FormLabel>
                          <input {...field} type="number" step="1" min="0" className={`form-control ${fieldState.error ? 'is-invalid' : ''}`} />
                          {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                        </div>
                      )}
                    />
                  </Col>

                  {/* traffic charge  */}
                  {/* <Col md={12} className="d-flex justify-content-center align-items-center py-2">
                    <Badge variant="secondary" className="fs-5">
                      Traffic Charges in %
                    </Badge>
                  </Col>
                  {['LOW', 'MODERATE', 'HEAVY', 'SEVERE', 'DEFAULT'].map((key) => (
                    <Col md={6} lg={4} key={key}>
                      <Controller
                        name={`trafficMultipliers.${key}`}
                        control={control}
                        rules={{
                          required: `${key} multiplier is required`,
                          pattern: {
                            value: /^[0-9]+$/,
                            message: 'Only whole numbers allowed (no decimals)',
                          },
                          min: { value: 10, message: 'Minimum 10×' },
                          max: { value: 100, message: 'Maximum 100×' },
                        }}
                        render={({ field, fieldState }) => (
                          <div className="mb-3">
                            <FormLabel>{key}</FormLabel>
                            <input
                              {...field}
                              type="number"
                              step="1" // ← key change: no decimals
                              min="10"
                              max="100"
                              className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                              placeholder="e.g. 25"
                              onWheel={(e) => e.target.blur()} // optional but recommended
                            />
                            {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                          </div>
                        )}
                      />
                    </Col>
                  ))} */}

                  {/* policy section */}
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Privacy Policy">
                      <Controller
                        name="privacyPolicy"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Terms Condition">
                      <Controller
                        name="termAndCondition"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="About Us">
                      <Controller
                        name="aboutUs"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Help and Support">
                      <Controller
                        name="helpandSupport"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Button type="submit" variant="primary" className="w-25 mx-auto" disabled={loading}>
                    Save
                  </Button>
                </form>
              </Row>
            </CardBody>
          </Card>
        </Col>
      )}
    </Row>
  )
}

export default CompanyForm
