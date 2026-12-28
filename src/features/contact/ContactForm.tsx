import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { GitBranch, LockKeyhole } from 'lucide-react'
import { toast, ToastContainer } from 'react-toastify'
import { messageService } from '@/api'
import { WindowDots } from '@/components/ui/WindowDots'
import { profile } from '@/config/profile'
import { useLanguage } from '@/hooks/useLanguage'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import {
  messageSchema,
  type MessageErrorKey,
  type MessageFormValues,
} from '@/schemas/message'
import requestErrorKey from '@/utils/requestErrorKey'
import styles from './ContactForm.module.css'

interface FieldProps {
  id: keyof MessageFormValues
  error?: string
  children: ReactNode
}

function Field({ id, error, children }: FieldProps) {
  const { t } = useLanguage()

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{t.contact[id]}</label>
      {children}
      {error && (
        <span id={`${id}-error`} className={styles.field__error} role="alert">
          {t.contact.errors[error as MessageErrorKey]}
        </span>
      )}
    </div>
  )
}

interface SendErrorProps {
  reason: string
  linkText: string
  message: string
}

function SendError({ reason, linkText, message }: SendErrorProps) {
  return (
    <span>
      {reason}{' '}
      <a
        className="font-semibold underline"
        href={`${profile.whatsappUrl}&text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {linkText}
      </a>
    </span>
  )
}

export default function ContactForm() {
  const { language, t } = useLanguage()
  const { theme } = useTheme()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
    mode: 'onTouched',
  })

  const { mutate, isPending } = useMutation({
    mutationFn: (values: MessageFormValues) =>
      messageService.create({ ...values, language }),
    onSuccess: () => {
      toast.success(t.contact.sent)
      reset()
    },
    onError: (error, values) => {
      toast.error(
        <SendError
          reason={`${t.requestErrors[requestErrorKey(error)]} ${t.contact.notSent}`}
          linkText={t.contact.whatsapp}
          message={values.message}
        />,
        { autoClose: false }
      )
    },
  })

  const errorCount = Object.keys(errors).length

  const field = (id: keyof MessageFormValues) => ({
    id,
    ...register(id),
    className: cn(errors[id] && styles.error),
    'aria-invalid': !!errors[id],
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  })

  return (
    <>
      <form
        className={styles.form}
        onSubmit={handleSubmit((values) => mutate(values))}
        noValidate
      >
        <div className={styles.form__titlebar}>
          <WindowDots />
          <span className={styles.form__filename}>{t.contact.fileName}</span>
        </div>

        <div className={styles.form__body}>
          <div className={styles.form__row}>
            <Field id="firstName" error={errors.firstName?.message}>
              <input
                type="text"
                autoComplete="given-name"
                placeholder="Ada"
                {...field('firstName')}
              />
            </Field>
            <Field id="lastName" error={errors.lastName?.message}>
              <input
                type="text"
                autoComplete="family-name"
                placeholder="Lovelace"
                {...field('lastName')}
              />
            </Field>
          </div>

          <div className={styles.form__row}>
            <Field id="email" error={errors.email?.message}>
              <input
                type="email"
                autoComplete="email"
                placeholder={t.contact.emailPlaceholder}
                {...field('email')}
              />
            </Field>
            <Field id="phone" error={errors.phone?.message}>
              <input
                type="tel"
                autoComplete="tel"
                placeholder="+503 0000 0000"
                {...field('phone')}
              />
            </Field>
          </div>

          <Field id="message" error={errors.message?.message}>
            <textarea
              rows={6}
              placeholder={t.contact.messagePlaceholder}
              {...field('message')}
            />
          </Field>

          <p className={styles.form__privacy}>
            <LockKeyhole size={14} aria-hidden="true" />
            <span>{t.contact.privacy}</span>
          </p>

          <button
            type="submit"
            className={styles.form__submit}
            disabled={isPending}
          >
            {isPending && (
              <span className={styles.form__spinner} aria-hidden="true" />
            )}
            <span>{isPending ? t.contact.sending : t.contact.submit}</span>
          </button>
        </div>

        <div className={styles.form__statusbar}>
          <span className={styles.form__branch}>
            <GitBranch size={12} aria-hidden="true" /> main
          </span>
          <span
            className={cn(
              styles.form__diagnostics,
              errorCount === 0 && styles['form__diagnostics--clean']
            )}
          >
            <span className={styles['form__diagnostics-dot']} />
            {errorCount === 0
              ? t.contact.noErrors
              : t.contact.errorCount(errorCount)}
          </span>
        </div>
      </form>
      <ToastContainer position="top-center" theme={theme} />
    </>
  )
}
