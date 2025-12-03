import styles from './Section5.module.css'
import fr100 from '../../../public/Frame 100.png'
import fr104 from '../../../public/Frame 104.png'
function Section5() {
  return (
    <section className={styles.Section5}>
       <h2 className={styles.popularText}>Наши преимущества</h2>
       <div className={styles.advantage}>
        <div>
            <img src={fr100} alt="" />
        </div>
        <div>
            <img src={fr104} alt="" />
        </div>
       </div>
    </section>
  )
}

export default Section5
