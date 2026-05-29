// // import { useState, useEffect, useCallback } from 'react'
// // import { FormCard, FormHeader, FormBody, FormFooter, FieldGroup, FieldRow, Input, Select } from './FormCard'
// // import DataTable from './DataTable'
// // import { nominationsApi } from '../api'
// // import styles from './FormCard.module.css'

// // const STATES = [
// //   'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
// //   'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
// //   'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
// //   'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
// //   'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
// // ]
// // const DESIGNATIONS = ['DA', 'DAO', 'SDA']
// // const EMPTY = { state: '', name: '', designation: '', email: '', mobile: '' }

// // const COLUMNS = [
// //   { key: 'id',            label: '#' },
// //   { key: 'state',         label: 'State' },
// //   { key: 'employee_name', label: 'Employee Name' },
// //   { key: 'designation',   label: 'Designation' },
// //   { key: 'email',         label: 'Email' },
// //   { key: 'mobile',        label: 'Mobile' },
// //   { key: 'created_at',    label: 'Submitted At', render: (v) => new Date(v).toLocaleString() },
// // ]

// // const icon = (
// //   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //     <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
// //     <circle cx="9" cy="7" r="4"/>
// //     <polyline points="16 11 18 13 22 9"/>
// //   </svg>
// // )

// // export default function NominationForm() {
// //   const [form, setForm]       = useState(EMPTY)
// //   const [rows, setRows]       = useState([])
// //   const [loading, setLoading] = useState(true)
// //   const [error, setError]     = useState('')
// //   const [submitting, setSub]  = useState(false)

// //   const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

// //   const fetchRows = useCallback(async () => {
// //     try {
// //       setLoading(true)
// //       const res = await nominationsApi.getAll()
// //       setRows(res.data)
// //     } catch { setRows([]) }
// //     finally { setLoading(false) }
// //   }, [])

// //   useEffect(() => { fetchRows() }, [fetchRows])

// //   const handleSubmit = async () => {
// //     setError('')
// //     if (!form.state || !form.name || !form.designation || !form.email || !form.mobile)
// //       return setError('Please fill all required fields.')
// //     try {
// //       setSub(true)
// //       await nominationsApi.submit({ state: form.state, employee_name: form.name, designation: form.designation, email: form.email, mobile: form.mobile })
// //       setForm(EMPTY)
// //       fetchRows()
// //     } catch (err) { setError(err.message) }
// //     finally { setSub(false) }
// //   }

// //   const handleDelete = async (id) => {
// //     if (!confirm('Delete this record?')) return
// //     await nominationsApi.remove(id)
// //     fetchRows()
// //   }

// //   return (
// //     <FormCard>
// //       <FormHeader icon={icon} title="Nomination of DA Cadre Official" badge="Form 1" />
// //       <FormBody>
// //         {error && <p className={styles.error}>{error}</p>}
// //         <FieldGroup label="Name of State" required>
// //           <Select id="f1-state" value={form.state} onChange={set('state')} options={STATES} placeholder="Select state…" />
// //         </FieldGroup>
// //         <FieldRow>
// //           <FieldGroup label="Employee Name" required>
// //             <Input id="f1-name" placeholder="Enter full name" value={form.name} onChange={set('name')} />
// //           </FieldGroup>
// //           <FieldGroup label="Designation" required>
// //             <Select id="f1-desig" value={form.designation} onChange={set('designation')} options={DESIGNATIONS} />
// //           </FieldGroup>
// //         </FieldRow>
// //         <FieldRow>
// //           <FieldGroup label="Email" required>
// //             <Input type="email" id="f1-email" placeholder="official@gov.in" value={form.email} onChange={set('email')} />
// //           </FieldGroup>
// //           <FieldGroup label="Mobile Number" required>
// //             <Input type="tel" id="f1-mobile" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={set('mobile')} />
// //           </FieldGroup>
// //         </FieldRow>
// //         <DataTable columns={COLUMNS} rows={rows} onDelete={handleDelete} loading={loading} />
// //       </FormBody>
// //       <FormFooter onCancel={() => { setForm(EMPTY); setError('') }} onSubmit={handleSubmit} submitLabel={submitting ? 'Submitting…' : 'Submit Nomination'} />
// //     </FormCard>
// //   )
// // }


// import { useState, useEffect, useCallback } from 'react'
// import { FormCard, FormHeader, FormBody, FormFooter, FieldGroup, FieldRow, Input, Select } from './FormCard'
// import DataTable from './DataTable'
// import { nominationsApi } from '../api'
// import styles from './FormCard.module.css'

// const DESIGNATIONS = ['DA', 'DAO', 'SDA']
// const EMPTY = { state: '', name: '', designation: '', email: '', mobile: '' }
// const EMPTY_ERRORS = { state: '', name: '', designation: '', email: '', mobile: '' }

// // ── Validation rules ──────────────────────────────────────────
// function validateField(field, value) {
//   switch (field) {
//     case 'state':
//       if (!value) return 'Please select a state.'
//       return ''
//     case 'name':
//       if (!value.trim()) return 'Employee name is required.'
//       if (value.trim().length < 3) return 'Name must be at least 3 characters.'
//       if (value.trim().length > 100) return 'Name must be under 100 characters.'
//       if (/\d/.test(value)) return 'Name must not contain numbers.'
//       if (/[^a-zA-Z\s.''-]/.test(value)) return 'Name contains invalid characters.'
//       return ''
//     case 'designation':
//       if (!value) return 'Please select a designation.'
//       return ''
//     case 'email':
//       if (!value.trim()) return 'Email address is required.'
//       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email (e.g. name@gov.in).'
//       if (value.length > 200) return 'Email is too long.'
//       return ''
//     case 'mobile':
//       if (!value.trim()) return 'Mobile number is required.'
//       if (/[a-zA-Z]/.test(value)) return 'Mobile number must not contain letters.'
//       if (!/^[+]?[\d\s\-()]{10}$/.test(value.trim())) return 'Enter a valid mobile number (10 digits).'
//       return ''
//     default:
//       return ''
//   }
// }


// function validateAll(form) {
//   return Object.fromEntries(
//     Object.keys(EMPTY_ERRORS).map((k) => [k, validateField(k, form[k])])
//   )
// }

// const COLUMNS = [
//   { key: 'id',            label: '#' },
//   { key: 'state',         label: 'State' },
//   { key: 'employee_name', label: 'Employee Name' },
//   { key: 'designation',   label: 'Designation' },
//   { key: 'email',         label: 'Email' },
//   { key: 'mobile',        label: 'Mobile' },
//   { key: 'created_at',    label: 'Submitted At', render: (v) => new Date(v).toLocaleString() },
// ]

// const icon = (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
//     <circle cx="9" cy="7" r="4"/>
//     <polyline points="16 11 18 13 22 9"/>
//   </svg>
// )

// export default function NominationForm() {
//   const [form, setForm]         = useState(EMPTY)
//   const [errors, setErrors]     = useState(EMPTY_ERRORS)
//   const [touched, setTouched]   = useState(EMPTY_ERRORS)
//   const [rows, setRows]         = useState([])
//   const [states, setStates]     = useState([])
//   const [statesLoading, setStatesLoading] = useState(true)
//   const [statesError, setStatesError]     = useState('')
//   const [loading, setLoading]   = useState(true)
//   const [submitting, setSub]    = useState(false)

//   // ── Fetch states from API ────────────────────────────────────
//   useEffect(() => {
//     const fetchStates = async () => {
//       try {
//         setStatesLoading(true)
//         setStatesError('')
//         const res = await fetch('http://localhost:5000/api/states')
//         if (!res.ok) throw new Error(`Server error: ${res.status}`)
//         const data = await res.json()
//         // Support both: { data: [...] } or just an array
//         const list = Array.isArray(data) ? data : (data.data ?? [])
//         // Each item can be a string or { id, name } — normalise to string
//         setStates(list.map((s) => (typeof s === 'string' ? s : s.name)))
//       } catch (err) {
//         setStatesError('Could not load states. Please refresh.')
//         setStates([])
//       } finally {
//         setStatesLoading(false)
//       }
//     }
//     fetchStates()
//   }, [])

//   // ── Live change ──────────────────────────────────────────────
//   const set = (key) => (e) => {
//     const val = e.target.value
//     setForm((p) => ({ ...p, [key]: val }))
//     if (touched[key]) setErrors((p) => ({ ...p, [key]: validateField(key, val) }))
//   }

//   // ── Blur ─────────────────────────────────────────────────────
//   const handleBlur = (key) => () => {
//     setTouched((p) => ({ ...p, [key]: true }))
//     setErrors((p) => ({ ...p, [key]: validateField(key, form[key]) }))
//   }

//   // ── Fetch table rows ─────────────────────────────────────────
//   const fetchRows = useCallback(async () => {
//     try {
//       setLoading(true)
//       const res = await nominationsApi.getAll()
//       setRows(res.data)
//     } catch { setRows([]) }
//     finally { setLoading(false) }
//   }, [])

//   useEffect(() => { fetchRows() }, [fetchRows])

//   // ── Submit ───────────────────────────────────────────────────
//   const handleSubmit = async () => {
//     const allTouched = Object.fromEntries(Object.keys(EMPTY_ERRORS).map((k) => [k, true]))
//     setTouched(allTouched)
//     const allErrors = validateAll(form)
//     setErrors(allErrors)
//     if (Object.values(allErrors).some(Boolean)) return

//     try {
//       setSub(true)
//       await nominationsApi.submit({
//         state: form.state,
//         employee_name: form.name,
//         designation: form.designation,
//         email: form.email,
//         mobile: form.mobile,
//       })
//       setForm(EMPTY)
//       setErrors(EMPTY_ERRORS)
//       setTouched(EMPTY_ERRORS)
//       fetchRows()
//     } catch (err) {
//       setErrors((p) => ({ ...p, mobile: err.message }))
//     } finally { setSub(false) }
//   }

//   const handleCancel = () => {
//     setForm(EMPTY)
//     setErrors(EMPTY_ERRORS)
//     setTouched(EMPTY_ERRORS)
//   }

//   return (
//     <FormCard>
//       <FormHeader icon={icon} title="Nomination of DA Cadre Official" badge="Form 1" />
//       <FormBody>

//         {statesError && <p className={styles.error}>{statesError}</p>}

//         <FieldGroup label="Name of State" required error={errors.state}>
//           <Select
//             id="f1-state"
//             value={form.state}
//             onChange={set('state')}
//             onBlur={handleBlur('state')}
//             options={states}
//             placeholder={statesLoading ? 'Loading states…' : 'Select state…'}
//             hasError={!!errors.state}
//             disabled={statesLoading}
//           />
//         </FieldGroup>

//         <FieldRow>
//           <FieldGroup label="Employee Name" required error={errors.name}>
//             <Input
//               id="f1-name"
//               placeholder="Enter full name"
//               value={form.name}
//               onChange={set('name')}
//               onBlur={handleBlur('name')}
//               hasError={!!errors.name}
//             />
//           </FieldGroup>
//           <FieldGroup label="Designation" required error={errors.designation}>
//             <Select
//               id="f1-desig"
//               value={form.designation}
//               onChange={set('designation')}
//               onBlur={handleBlur('designation')}
//               options={DESIGNATIONS}
//               hasError={!!errors.designation}
//             />
//           </FieldGroup>
//         </FieldRow>

//         <FieldRow>
//           <FieldGroup label="Email" required error={errors.email}>
//             <Input
//               type="email"
//               id="f1-email"
//               placeholder="official@gov.in"
//               value={form.email}
//               onChange={set('email')}
//               onBlur={handleBlur('email')}
//               hasError={!!errors.email}
//             />
//           </FieldGroup>
//           <FieldGroup label="Mobile Number" required error={errors.mobile}>
//             <Input
//               type="tel"
//               id="f1-mobile"
//               placeholder="+91 XXXXX XXXXX"
//               value={form.mobile}
//               onChange={set('mobile')}
//               onBlur={handleBlur('mobile')}
//               hasError={!!errors.mobile}
//             />
//           </FieldGroup>
//         </FieldRow>

//         <DataTable
//           columns={COLUMNS}
//           rows={rows}
//           onDelete={async (id) => { if (!confirm('Delete this record?')) return; await nominationsApi.remove(id); fetchRows() }}
//           loading={loading}
//         />

//       </FormBody>
//       <FormFooter
//         onCancel={handleCancel}
//         onSubmit={handleSubmit}
//         submitLabel={submitting ? 'Submitting…' : 'Submit Nomination'}
//       />
//     </FormCard>
//   )
// }



import { useState, useEffect, useCallback } from 'react'
import { FormCard, FormHeader, FormBody, FormFooter, FieldGroup, FieldRow, Input, Select } from './FormCard'
import DataTable from './DataTable'
import { nominationsApi } from '../api'
import styles from './FormCard.module.css'

const EMPTY = { state: '', name: '', designation: '', email: '', mobile: '' }
const EMPTY_ERRORS = { state: '', name: '', designation: '', email: '', mobile: '' }

// ── Validation rules ──────────────────────────────────────────
function validateField(field, value) {
  switch (field) {
    case 'state':
      if (!value) return 'Please select a state.'
      return ''
    case 'name':
      if (!value.trim()) return 'Employee name is required.'
      if (value.trim().length < 3) return 'Name must be at least 3 characters.'
      if (value.trim().length > 100) return 'Name must be under 100 characters.'
      if (/\d/.test(value)) return 'Name must not contain numbers.'
      if (/[^a-zA-Z\s.''-]/.test(value)) return 'Name contains invalid characters.'
      return ''
    case 'designation':
      if (!value) return 'Please select a designation.'
      return ''
    case 'email':
      if (!value.trim()) return 'Email address is required.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email (e.g. name@gov.in).'
      if (value.length > 200) return 'Email is too long.'
      return ''
    case 'mobile':
      if (!value.trim()) return 'Mobile number is required.'
      if (/[a-zA-Z]/.test(value)) return 'Mobile number must not contain letters.'
      if (!/^[+]?[\d\s\-()]{10}$/.test(value.trim())) return 'Enter a valid mobile number (10 digits).'
      return ''
    default:
      return ''
  }
}

function validateAll(form) {
  return Object.fromEntries(
    Object.keys(EMPTY_ERRORS).map((k) => [k, validateField(k, form[k])])
  )
}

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
  const [form, setForm]         = useState(EMPTY)
  const [errors, setErrors]     = useState(EMPTY_ERRORS)
  const [touched, setTouched]   = useState(EMPTY_ERRORS)
  const [rows, setRows]         = useState([])
  const [states, setStates]                         = useState([])
  const [statesLoading, setStatesLoading]           = useState(true)
  const [statesError, setStatesError]               = useState('')
  const [designations, setDesignations]             = useState([])
  const [designationsLoading, setDesignationsLoading] = useState(true)
  const [designationsError, setDesignationsError]   = useState('')
  const [loading, setLoading]   = useState(true)
  const [submitting, setSub]    = useState(false)

  // ── Fetch states from API ────────────────────────────────────
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setStatesLoading(true)
        setStatesError('')
        const res = await fetch('http://localhost:5000/api/states')
        if (!res.ok) throw new Error(`Server error: ${res.status}`)
        const data = await res.json()
        const list = Array.isArray(data) ? data : (data.data ?? [])
        setStates(list.map((s) => (typeof s === 'string' ? s : s.name)))
      } catch {
        setStatesError('Could not load states. Please refresh.')
        setStates([])
      } finally {
        setStatesLoading(false)
      }
    }
    fetchStates()
  }, [])

  // ── Fetch designations from API ──────────────────────────────
  useEffect(() => {
    const fetchDesignations = async () => {
      try {
        setDesignationsLoading(true)
        setDesignationsError('')
        const res = await fetch('http://localhost:5000/api/designations')
        if (!res.ok) throw new Error(`Server error: ${res.status}`)
        const data = await res.json()
        const list = Array.isArray(data) ? data : (data.data ?? [])
        // Support string items or { id, name } / { id, designation_name } objects
        setDesignations(list.map((d) => (typeof d === 'string' ? d : (d.name ?? d.designation_name ?? d))))
      } catch {
        setDesignationsError('Could not load designations. Please refresh.')
        setDesignations([])
      } finally {
        setDesignationsLoading(false)
      }
    }
    fetchDesignations()
  }, [])

  // ── Live change ──────────────────────────────────────────────
  const set = (key) => (e) => {
    const val = e.target.value
    setForm((p) => ({ ...p, [key]: val }))
    if (touched[key]) setErrors((p) => ({ ...p, [key]: validateField(key, val) }))
  }

  // ── Blur ─────────────────────────────────────────────────────
  const handleBlur = (key) => () => {
    setTouched((p) => ({ ...p, [key]: true }))
    setErrors((p) => ({ ...p, [key]: validateField(key, form[key]) }))
  }

  // ── Fetch table rows ─────────────────────────────────────────
  const fetchRows = useCallback(async () => {
    try {
      setLoading(true)
      const res = await nominationsApi.getAll()
      setRows(res.data)
    } catch { setRows([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchRows() }, [fetchRows])

  // ── Submit ───────────────────────────────────────────────────
  const handleSubmit = async () => {
    const allTouched = Object.fromEntries(Object.keys(EMPTY_ERRORS).map((k) => [k, true]))
    setTouched(allTouched)
    const allErrors = validateAll(form)
    setErrors(allErrors)
    if (Object.values(allErrors).some(Boolean)) return

    try {
      setSub(true)
      await nominationsApi.submit({
        state: form.state,
        employee_name: form.name,
        designation: form.designation,
        email: form.email,
        mobile: form.mobile,
      })
      setForm(EMPTY)
      setErrors(EMPTY_ERRORS)
      setTouched(EMPTY_ERRORS)
      fetchRows()
    } catch (err) {
      setErrors((p) => ({ ...p, mobile: err.message }))
    } finally { setSub(false) }
  }

  const handleCancel = () => {
    setForm(EMPTY)
    setErrors(EMPTY_ERRORS)
    setTouched(EMPTY_ERRORS)
  }

  return (
    <FormCard>
      <FormHeader icon={icon} title="Nomination of DA Cadre Official" badge="Form 1" />
      <FormBody>

        {statesError && <p className={styles.error}>{statesError}</p>}
        {designationsError && <p className={styles.error}>{designationsError}</p>}

        <FieldGroup label="Name of State" required error={errors.state}>
          <Select
            id="f1-state"
            value={form.state}
            onChange={set('state')}
            onBlur={handleBlur('state')}
            options={states}
            placeholder={statesLoading ? 'Loading states…' : 'Select state…'}
            hasError={!!errors.state}
            disabled={statesLoading}
          />
        </FieldGroup>

        <FieldRow>
          <FieldGroup label="Employee Name" required error={errors.name}>
            <Input
              id="f1-name"
              placeholder="Enter full name"
              value={form.name}
              onChange={set('name')}
              onBlur={handleBlur('name')}
              hasError={!!errors.name}
            />
          </FieldGroup>
          <FieldGroup label="Designation" required error={errors.designation}>
            <Select
              id="f1-desig"
              value={form.designation}
              onChange={set('designation')}
              onBlur={handleBlur('designation')}
              options={designations}
              placeholder={designationsLoading ? 'Loading designations…' : 'Select…'}
              hasError={!!errors.designation}
              disabled={designationsLoading}
            />
          </FieldGroup>
        </FieldRow>

        <FieldRow>
          <FieldGroup label="Email" required error={errors.email}>
            <Input
              type="email"
              id="f1-email"
              placeholder="official@gov.in"
              value={form.email}
              onChange={set('email')}
              onBlur={handleBlur('email')}
              hasError={!!errors.email}
            />
          </FieldGroup>
          <FieldGroup label="Mobile Number" required error={errors.mobile}>
            <Input
              type="tel"
              id="f1-mobile"
              placeholder="+91 XXXXX XXXXX"
              value={form.mobile}
              onChange={set('mobile')}
              onBlur={handleBlur('mobile')}
              hasError={!!errors.mobile}
            />
          </FieldGroup>
        </FieldRow>

        <DataTable
          columns={COLUMNS}
          rows={rows}
          onDelete={async (id) => { if (!confirm('Delete this record?')) return; await nominationsApi.remove(id); fetchRows() }}
          loading={loading}
        />

      </FormBody>
      <FormFooter
        onCancel={handleCancel}
        onSubmit={handleSubmit}
        submitLabel={submitting ? 'Submitting…' : 'Submit Nomination'}
      />
    </FormCard>
  )
}
