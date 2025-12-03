import styles from './Section1.module.css'
import sectionImg from "../../../public/Вип товары.png"
import frame69 from "../../../public/Frame 69 (1).png"
import frame2 from '../../../public/Frame 69 (2).png'
import frame3 from "../../../public/Frame 69 (3).png"
import frame4 from '../../../public/Frame 69 (4).png'
import frame5 from '../../../public/Frame 69 (5).png'
import frame6 from '../../../public/Frame 69 (6).png'
import frame7 from '../../../public/Frame 69 (7).png'
import frame89 from '../../../public/Frame 84.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import   'swiper/swiper-bundle.css'

function Section1() {
  
  return (
    <section className={styles.section1}>
      <div className={styles.conSection}>
        <img src={sectionImg} alt="" className={styles.sectionImg}/>
      </div>
        <p className={styles.popularText}>Популярные категории</p>    
        <div className={styles.popularPtoducts}>
          <div className={styles.cPs}>
            <Swiper       
        slidesPerView={7}
        spaceBetween={1}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          360: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide> <div className={styles.cardPopular}>
              <div className={styles.cards}>
                <img src={frame69} alt="" />
                  <p className={styles.cardTxt}>Смартфоны</p>
              </div>
            </div></SwiperSlide>
        <SwiperSlide><div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame2} alt="" />
                     <p className={styles.cardTxt}>Пылесосы</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame3} alt="" />
                     <p className={styles.cardTxt}>Чехлы и защита</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide><div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame4} alt="" />
                     <p className={styles.cardTxt}>Игры и консоли</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide><div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame5} alt="" />
                     <p className={styles.cardTxt}>Клавиатуры,мышки</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide><div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame7} alt="" />
                     <p className={styles.cardTxt}>Ремешки</p>
                </div>
            </div></SwiperSlide>
        <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            <SwiperSlide> <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame6} alt="" />
                     <p className={styles.cardTxt}>Умный дом</p>
                </div>
            </div></SwiperSlide>
            </Swiper>
          </div>
          <div className={styles.tochki}>
             <img src={frame89} alt="" className={styles.customNext}/>
          </div>
        </div>
    </section>
  )
}

export default Section1
