import NominationForm from './components/NominationForm'
import MKIForm from './components/MKIForm'
import MCAForm from './components/MCAForm'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.heading}>CAG — Static Forms</h1>
      <NominationForm />
      <MKIForm />
      <MCAForm />
    </div>
  )
}
