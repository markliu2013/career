import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import TextField from '../components/TextField.jsx'
import { login } from '../api/auth.js'

export default function LoginPage({ onAuthed, onSwitch }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function setValue(key) {
    return (value) => {
      setForm((prev) => ({ ...prev, [key]: value }))
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function validate() {
    const errors = {}
    if (!form.username.trim()) {
      errors.username = '请输入用户名'
    }
    if (!form.password) {
      errors.password = '请输入密码'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    setFormError(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const result = await login({ username: form.username.trim(), password: form.password })
      onAuthed(result)
    } catch (error) {
      if (error.violations?.length) {
        setFieldErrors(Object.fromEntries(error.violations.map((item) => [item.fieldName, item.message])))
      }
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="登录" subtitle="继续维护你的职业资产">
      <form onSubmit={handleSubmit} noValidate>
        {formError ? <p className="alert">{formError}</p> : null}

        <TextField
          label="用户名"
          value={form.username}
          onChange={setValue('username')}
          error={fieldErrors.username}
          autoComplete="username"
          placeholder="请输入用户名"
          disabled={submitting}
        />
        <TextField
          label="密码"
          type="password"
          value={form.password}
          onChange={setValue('password')}
          error={fieldErrors.password}
          autoComplete="current-password"
          placeholder="请输入密码"
          disabled={submitting}
        />

        <button className="btn btn--primary" type="submit" disabled={submitting}>
          {submitting ? '登录中…' : '登录'}
        </button>
      </form>

      <p className="auth__switch">
        还没有账号？
        <button className="link" type="button" onClick={onSwitch}>
          注册
        </button>
      </p>
    </AuthLayout>
  )
}
