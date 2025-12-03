import {useState} from 'react'
import styles from './Btn.module.css'
function Btn() {
      const [isBlue, setIsBlue] = useState(true);
  return (
     <button 
    onClick={() => setIsBlue(!isBlue)}
   className={`${styles.button} ${isBlue ? styles.blue : styles.gray}`}
   >
   В корзину
   </button>
  )
}

export default Btn
