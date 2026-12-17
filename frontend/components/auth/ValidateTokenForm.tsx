
import { validateToken } from "@/action/validate-token";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { useEffect, useState, Dispatch, SetStateAction } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";


type ValidateTokenFormProps ={
  setIsValidToken: Dispatch<SetStateAction<boolean>>
  token: string
  setToken: Dispatch<SetStateAction<string>>
}

export default function ValidateTokenForm({setIsValidToken, token, setToken}:ValidateTokenFormProps) {

  

    const [isComplete, setIsComplete] = useState(false)

    const validateTokenInput = validateToken.bind(null, token)
    const [state, dispatch] = useFormState(validateTokenInput,{
        errors: [],
        success: ''
    })


    useEffect(()=>{
        if (isComplete) {
            dispatch()
        }
    },[isComplete, dispatch])

    useEffect(()=> {
        if (state.errors) {
            state.errors.forEach(error=>{
                toast.error(error)
            })
        }
        if (state.success) {
            toast.success(state.success)
            setIsValidToken(true)
        }
    },[state, setIsValidToken])

  const handleChange = (token: string) => {
    setIsComplete(false)
    setToken(token)
  }

  const handleComplete = () => {
  
    setIsComplete(true)
  }

  const fieldStyles =
    "h-12 w-10 sm:h-14 sm:w-12 text-center text-lg sm:text-xl font-extrabold text-[#141B2D] bg-[#F8FAFC] border-2 border-slate-200 rounded-xl shadow-xs placeholder-transparent transition-all hover:border-slate-300 focus:bg-white focus:border-[#47A329] focus:ring-4 focus:ring-[#47A329]/15 focus:outline-none";

  return (
    <div className="my-10 flex flex-col items-center justify-center gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-8">
      <p className="text-lg font-bold text-slate-600 sm:text-xl">
        Ingresa el código que recibiste{" "}
        <span className="text-[#F29D18]">por email</span>
      </p>

      <div className="flex items-center justify-center gap-2 sm:gap-3.5">
        <PinInput
          value={token}
          onChange={handleChange}
          onComplete={handleComplete}
        >
          <PinInputField className={fieldStyles} />
          <PinInputField className={fieldStyles} />
          <PinInputField className={fieldStyles} />
          <PinInputField className={fieldStyles} />
          <PinInputField className={fieldStyles} />
          <PinInputField className={fieldStyles} />
        </PinInput>
      </div>
    </div>
  )
}