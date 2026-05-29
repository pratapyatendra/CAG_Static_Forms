import { useState, useEffect, useCallback } from 'react'
import { FormCard, FormHeader, FormBody, FormFooter, FieldGroup, FieldRow, Textarea, Input } from './FormCard'
import DataTable from './DataTable'
import { mkiApi } from '../api'
import styles from './FormCard.module.css'

const EMPTY = { dueDate: '', allocDate: '', comment: '' }

const COLUMNS = [
  { key: 'id',         label: '#' },
  { key: 'due_date',   label: 'Due Date',        render: (v) => new Date(v).toLocaleDateString() },
  { key: 'alloc_date', label: 'Allocation Date',  render: (v) => new Date(v).toLocaleDateString() },
  { key: 'comment',    label: 'Comment' },
  { key: 'created_at', label: 'Submitted At',     render: (v) => new Date(v).toLocaleString() },
]

const icon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)

export default function MKIForm() {
  const [form, setForm]       = useState(EMPTY)
  const [rows, setRows]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [submitting, setSub]  = useState(false)

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const fetchRows = useCallback(async () => {
    try {
      setLoading(true)
      const res = await mkiApi.getAll()
      setRows(res.data)
    } catch { setRows([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchRows() }, [fetchRows])

  const handleSubmit = async () => {
    setError('')
    if (!form.dueDate || !form.allocDate) return setError('Please fill all required fields.')
    try {
      setSub(true)
      await mkiApi.submit({ due_date: form.dueDate, alloc_date: form.allocDate, comment: form.comment })
      setForm(EMPTY)
      fetchRows()
    } catch (err) { setError(err.message) }
    finally { setSub(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this record?')) return
    await mkiApi.remove(id)
    fetchRows()
  }

  return (
    <FormCard>
      <FormHeader icon={icon} title="MKI" badge="Form 2" />
      <FormBody>
        {error && <p className={styles.error}>{error}</p>}
        <FieldRow>
          <FieldGroup label="Due Date of MKI" required>
            <Input type="date" id="f2-due" value={form.dueDate} onChange={set('dueDate')} />
          </FieldGroup>
          <FieldGroup label="Allocation Date" required>
            <Input type="date" id="f2-alloc" value={form.allocDate} onChange={set('allocDate')} />
          </FieldGroup>
        </FieldRow>
        <FieldGroup label="Comment">
          <Textarea id="f2-comment" placeholder="Enter any remarks or comments here…" value={form.comment} onChange={set('comment')} />
        </FieldGroup>
        <DataTable columns={COLUMNS} rows={rows} onDelete={handleDelete} loading={loading} />
      </FormBody>
      <FormFooter onCancel={() => { setForm(EMPTY); setError('') }} onSubmit={handleSubmit} submitLabel={submitting ? 'Submitting…' : 'Submit'} />
    </FormCard>
  )
}
