import {useState} from 'react'
import styles from './Button3.module.css'
function Button3() {
      const [isBlue, setIsBlue] = useState(true);
  return (
     <button 
    onClick={() => setIsBlue(!isBlue)}
   className={`${styles.button} ${isBlue ? styles.blue : styles.gray}`}
   >
   Хочу купить оптом
   </button>
  )
}

export default Button3
