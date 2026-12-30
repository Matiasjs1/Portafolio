import { useState, useCallback, useRef, useEffect } from 'react'

const EMAIL_USER = 'matiasjsesto'
const EMAIL_DOMAIN = 'gmail.com'
export const CONTACT_EMAIL = `${EMAIL_USER}@${EMAIL_DOMAIN}`

export default function useCopyEmail() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      const el = document.createElement('textarea')
      el.value = CONTACT_EMAIL
      el.setAttribute('readonly', '')
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2200)
  }, [])

  return { email: CONTACT_EMAIL, copied, copyEmail }
}
