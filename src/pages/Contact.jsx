import { useEffect, useState } from 'react'

export default function Contact() {
  // ✅ useState: formular controlat + mesaje
  const [form, setForm] = useState({ nume: '', email: '', mesaj: '' })
  const [status, setStatus] = useState(null)

  function onChange(e) {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
  }

  function validate() {
    if (form.nume.trim().length < 3) return 'Numele trebuie să conțină cel puțin 3 caractere!'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Vă rugăm să introduceți o adresă de email validă!'
    if (form.mesaj.trim().length < 10) return 'Mesajul trebuie să conțină cel puțin 10 caractere!'
    return null
  }

  function onSubmit(e) {
    e.preventDefault()
    const err = validate()
    if (err) {
      setStatus({ type: 'error', message: err })
      return
    }
    setStatus({ type: 'success', message: 'Mesajul dumneavoastră a fost trimis cu succes! Vă mulțumim!' })
    setForm({ nume: '', email: '', mesaj: '' })
  }

  // ✅ useEffect: auto-închidere mesaj (UX)
  useEffect(() => {
    if (!status) return
    const id = window.setTimeout(() => setStatus(null), 6000)
    return () => window.clearTimeout(id)
  }, [status])

  return (
    <section className='contact'>
      <h2>Contact</h2>
      <div className='contact-info'>
        <p>Adresă: Strada Victoriei nr. 123, București</p>
        <p>Telefon: 0722 123 456</p>
        <p>Email: contact@cafeneauanoastra.ro</p>
      </div>

      <form id='formContact' onSubmit={onSubmit}>
        <div className='form-group'>
          <label htmlFor='nume'>Nume:</label>
          <input type='text' id='nume' name='nume' value={form.nume} onChange={onChange} required />
        </div>
        <div className='form-group'>
          <label htmlFor='email'>Email:</label>
          <input type='email' id='email' name='email' value={form.email} onChange={onChange} required />
        </div>
        <div className='form-group'>
          <label htmlFor='mesaj'>Mesaj:</label>
          <textarea id='mesaj' name='mesaj' value={form.mesaj} onChange={onChange} required />
        </div>
        <button type='submit'>Trimite</button>
      </form>

      {status && (
        <p className={`form-status ${status.type === 'success' ? 'ok' : 'err'}`} role='status'>
          {status.message}
        </p>
      )}
    </section>
  )
}
