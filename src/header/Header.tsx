
import styles from "./Header.module.css"
import imgHeader from "../../public/Frame 56.png"
import searchImg from "../../public/search-01.png"
import catalogImg from "../../public/Package.svg"
import catalogImg2 from "../../public/Component 1.png"
import catalogImg3 from '../../public/Component 1 (1).png'
import catalogImg4 from '../../public/Component 1 (2).png'
function Header() {
  return (
    <div className={styles.header}>
      <div className={styles.header_container}>
           <div className={styles.header_img}>
               <img src={imgHeader} alt="" />
           </div>
           <div className={styles.input}>
                <img src={searchImg} alt="" className={styles.searchImg} />
                <input type="text" className={styles.input_search} placeholder="Поиск"/>
           </div>
           <div className={styles.catalogs}>
                <div className={styles.cataloG}>
                     <img src={catalogImg} alt="" className={styles.images}/>
                     <p className={styles.textCatalog}>Каталог</p>
                </div>
                 <div className={styles.cataloG}>
                     <img src={catalogImg} alt="" className={styles.images}/>
                     <p className={styles.textCatalog} >Мои заказы</p>
                </div>
                 <div className={styles.cataloG}>
                     <img src={catalogImg2} alt="" className={styles.images}/>
                     <p className={styles.textCatalog}>Избранное</p>
                </div>
                 <div className={styles.cataloG}>
                     <img src={catalogImg3} alt="" className={styles.images}/>
                     <p className={styles.textCatalog}>Корзина</p>
                </div>
                 <div className={styles.cataloG}>
                     <img src={catalogImg4} alt="" className={styles.images}/>
                     <p className={styles.textCatalog}>Войти</p>
                </div>
           </div>
      </div>
    </div>
  )
}

export default Header
