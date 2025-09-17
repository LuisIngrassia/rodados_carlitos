'use client'

import * as React from 'react'
import { MinusIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type SlotState = { char?: string; hasFakeCaret?: boolean; isActive?: boolean }
type OTPContextValue = { slots: SlotState[] }
export const OTPInputContext = React.createContext<OTPContextValue | null>(null)

type LocalOTPInputProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string
  onChange: (value: string) => void
  maxLength: number
  containerClassName?: string
}

function InputOTP({
  className,
  containerClassName,
  value,
  onChange,
  maxLength,
  ...props
}: LocalOTPInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const chars = Array.from({ length: maxLength }).map((_, i) => value[i] ?? '')
  const [activeIndex, setActiveIndex] = React.useState(0)

  const slots: SlotState[] = chars.map((char, i) => ({
    char,
    hasFakeCaret: activeIndex === i && !char,
    isActive: activeIndex === i,
  }))

  return (
    <OTPInputContext.Provider value={{ slots }}>
      <div
        data-slot="input-otp"
        className={cn('flex items-center gap-2 has-disabled:opacity-50', containerClassName)}
      >
        <input
          ref={inputRef}
          inputMode="numeric"
          autoComplete="one-time-code"
          value={value}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '').slice(0, maxLength)
            onChange(v)
            setActiveIndex(Math.min(v.length, maxLength - 1))
          }}
          onFocus={() => setActiveIndex(Math.min(value.length, maxLength - 1))}
          className={cn('sr-only', className)}
          {...props}
        />
        {props.children}
      </div>
    </OTPInputContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn('flex items-center', className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        'data-[active=true]:border-ring data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40 aria-invalid:border-destructive data-[active=true]:aria-invalid:border-destructive dark:bg-input/30 border-input relative flex h-9 w-9 items-center justify-center border-y border-r text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md data-[active=true]:z-10 data-[active=true]:ring-[3px]',
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
