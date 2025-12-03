import {useState} from 'react'
import styles from './Button4.module.css'
function Button4() {
      const [isBlue, setIsBlue] = useState(true);
  return (
     <button 
    onClick={() => setIsBlue(!isBlue)}
   className={`${styles.button} ${isBlue ? styles.blue : styles.gray}`}
   >
   Обратная связь
   </button>
  )
}

export default Button4