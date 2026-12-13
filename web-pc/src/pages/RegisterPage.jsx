import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import TextField from '../components/TextField.jsx'
import { register } from '../api/auth.js'

const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/

export default function RegisterPage({ onAuthed, onSwitch }) {
  const [form, setForm] = useState({ username: '', password: '', confirm: '' })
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
    if (!USERNAME_PATTERN.test(form.username.trim())) {
      errors.username = '用户名需为 3-20 位字母、数字或下划线'
    }
    if (form.password.length < 6 || form.password.length > 32) {
      errors.password = '密码长度需为 6-32 位'
    }
    if (form.confirm !== form.password) {
      errors.confirm = '两次输入的密码不一致'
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
      // 注册成功即登录，后端直接返回 accessToken
      const result = await register({ username: form.username.trim(), password: form.password })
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
    <AuthLayout title="注册" subtitle="创建账号，开始积累职业资产">
      <form onSubmit={handleSubmit} noValidate>
        {formError ? <p className="alert">{formError}</p> : null}

        <TextField
          label="用户名"
          value={form.username}
          onChange={setValue('username')}
          error={fieldErrors.username}
          autoComplete="username"
          placeholder="3-20 位字母、数字或下划线"
          disabled={submitting}
        />
        <TextField
          label="密码"
          type="password"
          value={form.password}
          onChange={setValue('password')}
          error={fieldErrors.password}
          autoComplete="new-password"
          placeholder="6-32 位"
          disabled={submitting}
        />
        <TextField
          label="确认密码"
          type="password"
          value={form.confirm}
          onChange={setValue('confirm')}
          error={fieldErrors.confirm}
          autoComplete="new-password"
          placeholder="再次输入密码"
          disabled={submitting}
        />

        <button className="btn btn--primary" type="submit" disabled={submitting}>
          {submitting ? '注册中…' : '注册并登录'}
        </button>
      </form>

      <p className="auth__switch">
        已有账号？
        <button className="link" type="button" onClick={onSwitch}>
          登录
        </button>
      </p>
    </AuthLayout>
  )
}
