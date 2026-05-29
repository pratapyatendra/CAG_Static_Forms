// import styles from './FormCard.module.css'

// export function FormCard({ children }) {
//   return <div className={styles.card}>{children}</div>
// }

// export function FormHeader({ icon, title, badge }) {
//   return (
//     <div className={styles.header}>
//       <span className={styles.icon}>{icon}</span>
//       <span className={styles.title}>{title}</span>
//       <span className={styles.badge}>{badge}</span>
//     </div>
//   )
// }

// export function FormBody({ children }) {
//   return <div className={styles.body}>{children}</div>
// }

// export function FormFooter({ onCancel, onSubmit, submitLabel = 'Submit' }) {
//   return (
//     <div className={styles.footer}>
//       <button className={`${styles.btn} ${styles.btnSecondary}`} type="button" onClick={onCancel}>
//         ✕ Cancel
//       </button>
//       <button className={`${styles.btn} ${styles.btnPrimary}`} type="button" onClick={onSubmit}>
//         ✓ {submitLabel}
//       </button>
//     </div>
//   )
// }

// export function FieldGroup({ label, required, children }) {
//   return (
//     <div className={styles.fieldGroup}>
//       <label className={styles.fieldLabel}>
//         {label}{required && <span className={styles.required}> *</span>}
//       </label>
//       {children}
//     </div>
//   )
// }

// export function FieldRow({ children }) {
//   return <div className={styles.fieldRow}>{children}</div>
// }

// export function Input({ type = 'text', id, placeholder, value, onChange }) {
//   return (
//     <input
//       className={styles.fieldInput}
//       type={type}
//       id={id}
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//     />
//   )
// }

// export function Select({ id, value, onChange, options, placeholder }) {
//   return (
//     <select className={styles.fieldInput} id={id} value={value} onChange={onChange}>
//       <option value="" disabled>{placeholder || 'Select…'}</option>
//       {options.map((opt) =>
//         typeof opt === 'string'
//           ? <option key={opt} value={opt}>{opt}</option>
//           : <option key={opt.value} value={opt.value}>{opt.label}</option>
//       )}
//     </select>
//   )
// }

// export function Textarea({ id, placeholder, value, onChange }) {
//   return (
//     <textarea
//       className={`${styles.fieldInput} ${styles.textarea}`}
//       id={id}
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//     />
//   )
// }



import styles from './FormCard.module.css'

export function FormCard({ children }) {
  return <div className={styles.card}>{children}</div>
}

export function FormHeader({ icon, title, badge }) {
  return (
    <div className={styles.header}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.title}>{title}</span>
      <span className={styles.badge}>{badge}</span>
    </div>
  )
}

export function FormBody({ children }) {
  return <div className={styles.body}>{children}</div>
}

export function FormFooter({ onCancel, onSubmit, submitLabel = 'Submit' }) {
  return (
    <div className={styles.footer}>
      <button className={`${styles.btn} ${styles.btnSecondary}`} type="button" onClick={onCancel}>
        ✕ Cancel
      </button>
      <button className={`${styles.btn} ${styles.btnPrimary}`} type="button" onClick={onSubmit}>
        ✓ {submitLabel}
      </button>
    </div>
  )
}

export function FieldGroup({ label, required, children, error }) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>
        {label}{required && <span className={styles.required}> *</span>}
      </label>
      {children}
      {error && (
        <span className={styles.fieldError}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </span>
      )}
    </div>
  )
}

export function FieldRow({ children }) {
  return <div className={styles.fieldRow}>{children}</div>
}

export function Input({ type = 'text', id, placeholder, value, onChange, onBlur, hasError }) {
  return (
    <input
      className={`${styles.fieldInput} ${hasError ? styles.fieldInputError : ''}`}
      type={type}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
    />
  )
}

export function Select({ id, value, onChange, onBlur, options, placeholder, hasError, disabled }) {
  return (
    <select
      className={`${styles.fieldInput} ${hasError ? styles.fieldInputError : ''} ${disabled ? styles.fieldInputDisabled : ''}`}
      id={id}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      disabled={disabled}
    >
      <option value="" disabled>{placeholder || 'Select…'}</option>
      {options.map((opt) =>
        typeof opt === 'string'
          ? <option key={opt} value={opt}>{opt}</option>
          : <option key={opt.value} value={opt.value}>{opt.label}</option>
      )}
    </select>
  )
}

export function Textarea({ id, placeholder, value, onChange, onBlur, hasError }) {
  return (
    <textarea
      className={`${styles.fieldInput} ${styles.textarea} ${hasError ? styles.fieldInputError : ''}`}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
    />
  )
}
