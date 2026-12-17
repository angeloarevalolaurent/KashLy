"use client"
import { confirmAccount } from '@/action/confirm-account'
import { PinInput, PinInputField } from '@chakra-ui/pin-input'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useFormState } from 'react-dom'
import { toast } from 'react-toastify'

export const ConfirmAccountForm = () => {
    const router = useRouter()
    const [isComplete, setIsComplete] = useState(false)
    const [token, setToken]= useState('')

    const confirmAccountWithToken  = confirmAccount.bind(null, token)
    const [state, dispatch] = useFormState(confirmAccountWithToken ,{
        errors: [],
        success:''
    })


    useEffect(()=> {
        if (isComplete) {
            dispatch()
        }
    },[isComplete, dispatch])

    useEffect(()=>{
        if (state.errors) {
            state.errors.forEach(error =>
                toast.error(error)
            )
        }
        if (state.success) {
            toast.success(state.success)
            router.push('/auth/login')
        }
    }, [state,dispatch, router])
    
    const handleChange = (token: string) =>{
        setIsComplete(false)
        setToken(token)
        
    }

    const handleComplete = () => {
        setIsComplete(true)
    }

  return (
    <>
      <div className="my-10 flex justify-center gap-2.5 sm:gap-4">
        <PinInput
            value={token}
            onChange={handleChange}
            onComplete={handleComplete}
        >
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
          <PinInputField className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-xl font-black text-[#141B2D] shadow-sm outline-none transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 sm:h-14 sm:w-12" />
        </PinInput>
      </div>
    </>
  )
}