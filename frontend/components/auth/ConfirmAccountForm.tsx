"use client"
import { PinInput, PinInputField } from '@chakra-ui/pin-input'

export const ConfirmAccountForm = () => {
  return (
    <>
      <div className="my-10 flex justify-center gap-2.5 sm:gap-4">
        <PinInput>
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