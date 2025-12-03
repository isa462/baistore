import styles from './Footer.module.css'
import iconspng from '../../public/Icons.png'
import telpng from '../../public/Component 1 (3).png'
import Button4 from '../shared/button4/Button4'
import frame1231 from '../../public/Frame 123 (1).png'
import frameWhite from '../../public/Frame 132 (1).png'
import frame133White from '../../public/Frame 133 (1).png'
import frame134Wite from '../../public/Frame 134 (1).png'
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerPng}>
            <div className={styles.container1Card}>
                <img src={frame1231} alt="" />
                <div className={styles.adres}>
                    <img src={iconspng} alt="" className={styles.geolacation}/>
                    <p>Барклая 8, Старая горбушка</p>
                </div>
                <div className={styles.adres}>
                    <img src={telpng} alt="" className={styles.geolacation}/>
                    <p>+7 977 371-88-80</p>
                </div>
                <div className={styles.button} ><Button4/></div>
                <div className={styles.social}>
                    <div className={styles.socialImg}><img src={frameWhite} alt="" /></div>
                     <div className={styles.socialImg}><img src={frame133White} alt="" /></div>
                      <div className={styles.socialImg}><img src={frame134Wite} alt="" /></div>
                </div>
            </div>
        </div>
        <div className={styles.catalogFooter}>
            <a href="" className={styles.a}>Каталог</a>
            <div className={styles.catalog}>
                <div className={styles.catalogS}>
                    <p>Смартфоны</p>
                    <p>Планшеты</p>
                    <p>Умные часы</p>
                    <p>Наушники</p>
                    <p>Игры и консоли</p>
                    <p>Портативная акустика</p>
                    <p>Умный дом</p>
                </div>
                <div className={styles.catalog1}>
                    <p>Чехлы и защита</p>
                    <p>Ремешки</p>
                    <p>Клавиатуры, мышки, стилусы </p>
                    <p>Накопители</p>
                    <p>Держатели для устройств</p>
                    <p>Поисковые трекеры</p>
                </div>
                <div className={styles.catalog2}>
                   <p>Apple</p>
                   <p>Mac</p> 
                   <p>iPhone</p> 
                   <p>Watch</p> 
                   <p>iPad</p> 
                   <p>Airpods</p>
                   <p>Аксессуары Apple</p>  
                </div>
            </div>
            <div className={styles.catalog22}>
                 <a href="" style={{color:'white'}}>Профиль</a>
                <div className={styles.moreP}>
                    <p>Избранное</p>
                    <p>Корзина</p>
                </div>
            </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
