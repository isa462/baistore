import styles from './Section2.module.css'
import group1Png from '../../../public/Group 1.png'
import ellipse1png from '../../../public/Ellipse 1.png'
import Buttons from '../../shared/button1/Buttons'
import Btn from '../../shared/button2/Btn'
import frame58 from '../../../public/Frame 58.png'
import frame59 from '../../../public/Frame 59.png'
import frame25Png from '../../../public/Frame 25.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import   'swiper/swiper-bundle.css'
function Section2() {
  return (
    <section className={styles.section2}>
        <h2 className={styles.h2}>Новинки</h2>
      <div className={styles.cardsSection}>
      <Swiper
        slidesPerView={4}
        spaceBetween={40}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
         <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardsSectionProducts}>
                <div className={styles.card1}>
                     <img src={group1Png} alt="" className={styles.bg}/>
                        <img src={frame58} alt="" className={styles.positionImg}/>
                        <img src={frame59} alt="" className={styles.positionImg2}/>
                     <p className={styles.nameProdutc}>Пылесос</p>
                     <p className={styles.infoName}>Вертикальный пылесос Tineco<br/> Floor One S5 Plus </p>
                    <div className={styles.infoProductPrice}>
                        <div className={styles.inStock}>
                         <img src={ellipse1png} alt="" className={styles.green}/>
                         <p>В наличии</p>
                        </div>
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
        </SwiperSlide>
      </Swiper>
      </div>
     <img src={frame25Png} alt=""  className={styles.paginationPng}/>
    </section>
  )
}
export default Section2
