import styles from './Section6.module.css'
import frame123  from '../../../public/Frame 123.png'
import iconspng from '../../../public/Icons.png'
import telpng from '../../../public/Component 1 (3).png'
import Button4 from '../../shared/button4/Button4'
import frame132png from '../../../public/Frame 132.png'
import frame133 from '../../../public/Frame 133.png'
import frame134 from '../../../public/Frame 134.png'
import vector1png from '../../../public/Vector (1).png'
function Section6() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.Section6}>
        <div className={styles.container1}>
            <div className={styles.container1Card}>
                <img src={frame123} alt="" />
                <div className={styles.adres}>
                    <img src={iconspng} alt="" className={styles.geolacation}/>
                    <p>Барклая 8, Старая горбушка</p>
                </div>
                <div className={styles.adres}>
                    <img src={telpng} alt="" className={styles.geolacation}/>
                    <p>+7 977 371-88-80</p>
                </div>
                <div className={styles.button}><Button4/></div>
                <div className={styles.social}>
                    <div className={styles.socialImg}><img src={frame132png} alt="" /></div>
                     <div className={styles.socialImg}><img src={frame133} alt="" /></div>
                      <div className={styles.socialImg}><img src={frame134} alt="" /></div>
                </div>
            </div>
        </div>
        <div className={styles.container2}>
            <div className={styles.paddings}>
                <div className={styles.texth1}><h1>О НАС:</h1></div>
                <div className={styles.description}>
                Наша техника варит кофе, гладит рубашки, готовит вкусный ужин и делает уборку за вас. А вместе с этим — вы найдёте у нас пледы, подушки, посуду и ещё много приятных мелочей.
                Тысячи довольных клиентов уже выбрали нас за надёжность, выгодные цены и тёплый сервис. Попробуйте и вы — делаем ваш быт проще и приятнее каждый день!
                </div>
                <div className={styles.moreDescription}>Показать полностью
                    <div className={styles.vectorpng}>
                        <img src={vector1png} alt="" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Section6
