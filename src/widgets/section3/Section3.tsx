import styles from './Section3.module.css'
import group1Png from '../../../public/Group 1.png'
import Buttons from '../../shared/button1/Buttons'
import Btn from '../../shared/button2/Btn'
import frame58 from '../../../public/Frame 58.png'
import frame59 from '../../../public/Frame 59.png'
import Button3 from '../../shared/button3/Button3'
function Section3() {
  return (
    <section className={styles.section2}>
        <div className={styles.border}></div>
        <h2 className={styles.h2}>Акции</h2>
        <div className={styles.btn3}><Button3/></div>
      <div className={styles.cardsSection}>
           <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                       
                       <div className={styles.inPrice}>
                         <p className={styles.realPrice}>31,500 ₽</p>
                         <p className={styles.promotion}>28,990 ₽</p>
                       </div>
                    </div> 
                    <div className={styles.btns}>
                    <Buttons />
                    <Btn />
                    </div>
                </div>
           </div>
           <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        
                       <div className={styles.inPrice}>
                         <p className={styles.realPrice}>31,500 ₽</p>
                         <p className={styles.promotion}>28,990 ₽</p>
                       </div>
                    </div> 
                    <div className={styles.btns}>
                    <Buttons />
                    <Btn />
                    </div>
                </div>
           </div>
           <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        
                       <div className={styles.inPrice}>
                         <p className={styles.realPrice}>31,500 ₽</p>
                         <p className={styles.promotion}>28,990 ₽</p>
                       </div>
                    </div> 
                    <div className={styles.btns}>
                    <Buttons />
                    <Btn />
                    </div>
                </div>
           </div>
           <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                       
                       <div className={styles.inPrice}>
                         <p className={styles.realPrice}>31,500 ₽</p>
                         <p className={styles.promotion}>28,990 ₽</p>
                       </div>
                    </div> 
                    <div className={styles.btns}>
                    <Buttons />
                    <Btn />
                    </div>
                </div>
           </div>
      </div>
    </section>
  )
}

export default Section3