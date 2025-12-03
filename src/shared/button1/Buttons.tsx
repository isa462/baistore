import { useState } from 'react';
import styles from './Buttons.module.css'

function Buttons() {
  const [isBlue, setIsBlue] = useState(false);
  return(
   
  <button 
   onClick={() => setIsBlue(!isBlue)}
   className={`${styles.button} ${isBlue ? styles.blue : styles.gray}`}
   >
   В избранное
   </button>
)
}
export default Buttons;