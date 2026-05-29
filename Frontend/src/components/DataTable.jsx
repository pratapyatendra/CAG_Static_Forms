import styles from './DataTable.module.css'

export default function DataTable({ columns, rows, onDelete, loading }) {
  if (loading) return <div className={styles.state}>Loading records…</div>
  if (!rows.length) return <div className={styles.state}>No records yet. Submit the form above to add one.</div>

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => <th key={col.key} className={styles.th}>{col.label}</th>)}
            <th className={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={styles.tr}>
              {columns.map((col) => (
                <td key={col.key} className={styles.td}>
                  {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                </td>
              ))}
              <td className={styles.td}>
                <button className={styles.deleteBtn} onClick={() => onDelete(row.id)} title="Delete">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
