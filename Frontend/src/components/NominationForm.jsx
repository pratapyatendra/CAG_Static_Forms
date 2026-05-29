import { useState, useEffect, useCallback } from 'react'
import { FormCard, FormHeader, FormBody, FormFooter, FieldGroup, FieldRow, Input, Select } from './FormCard'
import DataTable from './DataTable'
import { nominationsApi } from '../api'
import styles from './FormCard.module.css'

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
  'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
]
const DESIGNATIONS = ['DA', 'DAO', 'SDA']
const EMPTY = { state: '', name: '', designation: '', email: '', mobile: '' }

const COLUMNS = [
  { key: 'id',            label: '#' },
  { key: 'state',         label: 'State' },
  { key: 'employee_name', label: 'Employee Name' },
  { key: 'designation',   label: 'Designation' },
  { key: 'email',         label: 'Email' },
  { key: 'mobile',        label: 'Mobile' },
  { key: 'created_at',    label: 'Submitted At', render: (v) => new Date(v).toLocaleString() },
]

const icon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <polyline points="16 11 18 13 22 9"/>
  </svg>
)

export default function NominationForm() {
  const [form, setForm]       = useState(EMPTY)
  const [rows, setRows]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [submitting, setSub]  = useState(false)

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const fetchRows = useCallback(async () => {
    try {
      setLoading(true)
      const res = await nominationsApi.getAll()
      setRows(res.data)
    } catch { setRows([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchRows() }, [fetchRows])

  const handleSubmit = async () => {
    setError('')
    if (!form.state || !form.name || !form.designation || !form.email || !form.mobile)
      return setError('Please fill all required fields.')
    try {
      setSub(true)
      await nominationsApi.submit({ state: form.state, employee_name: form.name, designation: form.designation, email: form.email, mobile: form.mobile })
      setForm(EMPTY)
      fetchRows()
    } catch (err) { setError(err.message) }
    finally { setSub(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this record?')) return
    await nominationsApi.remove(id)
    fetchRows()
  }

  return (
    <FormCard>
      <FormHeader icon={icon} title="Nomination of DA Cadre Official" badge="Form 1" />
      <FormBody>
        {error && <p className={styles.error}>{error}</p>}
        <FieldGroup label="Name of State" required>
          <Select id="f1-state" value={form.state} onChange={set('state')} options={STATES} placeholder="Select state…" />
        </FieldGroup>
        <FieldRow>
          <FieldGroup label="Employee Name" required>
            <Input id="f1-name" placeholder="Enter full name" value={form.name} onChange={set('name')} />
          </FieldGroup>
          <FieldGroup label="Designation" required>
            <Select id="f1-desig" value={form.designation} onChange={set('designation')} options={DESIGNATIONS} />
          </FieldGroup>
        </FieldRow>
        <FieldRow>
          <FieldGroup label="Email" required>
            <Input type="email" id="f1-email" placeholder="official@gov.in" value={form.email} onChange={set('email')} />
          </FieldGroup>
          <FieldGroup label="Mobile Number" required>
            <Input type="tel" id="f1-mobile" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={set('mobile')} />
          </FieldGroup>
        </FieldRow>
        <DataTable columns={COLUMNS} rows={rows} onDelete={handleDelete} loading={loading} />
      </FormBody>
      <FormFooter onCancel={() => { setForm(EMPTY); setError('') }} onSubmit={handleSubmit} submitLabel={submitting ? 'Submitting…' : 'Submit Nomination'} />
    </FormCard>
  )
}
