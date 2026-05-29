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

export function FieldGroup({ label, required, children }) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>
        {label}{required && <span className={styles.required}> *</span>}
      </label>
      {children}
    </div>
  )
}

export function FieldRow({ children }) {
  return <div className={styles.fieldRow}>{children}</div>
}

export function Input({ type = 'text', id, placeholder, value, onChange }) {
  return (
    <input
      className={styles.fieldInput}
      type={type}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  )
}

export function Select({ id, value, onChange, options, placeholder }) {
  return (
    <select className={styles.fieldInput} id={id} value={value} onChange={onChange}>
      <option value="" disabled>{placeholder || 'Select…'}</option>
      {options.map((opt) =>
        typeof opt === 'string'
          ? <option key={opt} value={opt}>{opt}</option>
          : <option key={opt.value} value={opt.value}>{opt.label}</option>
      )}
    </select>
  )
}

export function Textarea({ id, placeholder, value, onChange }) {
  return (
    <textarea
      className={`${styles.fieldInput} ${styles.textarea}`}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  )
}
