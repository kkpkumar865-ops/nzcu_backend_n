'use client'

import TextFormInput from '@/components/form/TextFormInput'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import { useUpdateTransactionMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const TransactionUpdateForm = ({ currentData, isUpdate, isTrue, toggle, statusUpdate }) => {
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: { action: statusUpdate, withdrawalId: currentData?._id, message: '', externalTransactionId: '' },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({ action: statusUpdate, withdrawalId: currentData?._id, message: '', externalTransactionId: '' })
    } else {
      reset({ action: statusUpdate, withdrawalId: currentData?._id, message: '', externalTransactionId: '' })
    }
  }, [currentData, isUpdate, reset, isTrue, statusUpdate])

  const [updateTransaction] = useUpdateTransactionMutation()

  const onSubmit = async (data) => {
    setLoading(true)

    const rawData = {}
    for (const key in data) {
      if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
        rawData[key] = data[key]
      }
    }
    // rawData.tid = currentData?._id

    try {
      const res = await updateTransaction({ data: rawData }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        toggle()
        setValue({ action: statusUpdate, withdrawalId: '', message: '', externalTransactionId: '' })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'transaction update error')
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
          {isUpdate ? 'Approved' : 'Reject'} Transaction
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ModalBody>
          {isUpdate ? (
            <TextFormInput name="externalTransactionId" required type="text" label="Transaction Id*" control={control} containerClassName="mb-3" />
          ) : (
            <TextAreaFormInput name="message" required label="Reason*" control={control} rows={5} />
          )}
        </ModalBody>
        <ModalFooter>
          <Button type="button" variant="secondary" onClick={toggle}>
            Close
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || (isUpdate ? (watch('externalTransactionId') ?? '').trim().length === 0 : (watch('message') ?? '').trim().length === 0)}>
            Save
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  )
}

export default TransactionUpdateForm
