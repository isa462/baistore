import frame90png from '../../../public/Frame 90.png'
import frame93 from '../../../public/Frame 93.png'
import frame95 from '../../../public/Frame 95.png'
import frame96 from '../../../public/Frame 96.png'
import frame92 from '../../../public/Frame 92.png'
import frame94 from '../../../public/Frame 94.png'
import styles from './Section4.module.css'
import frame89 from '../../../public/Frame 84.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import   'swiper/swiper-bundle.css'
function Section1() {
  return (
    <section className={styles.section1}>
        <h2 className={styles.popularText}>Бренды</h2>
        <div className={styles.popularPtoducts}>
          <Swiper
        slidesPerView={6}
        spaceBetween={5}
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
            slidesPerView: 6,
            spaceBetween: 50,
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide>
           <div className={styles.cardPopular}>
                  <div className={styles.cards}>
                     <img src={frame90png} alt="" />
                  </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame93} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame93} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
           
            <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame95} alt="" />
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
           <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame96} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
           <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame92} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
           <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame94} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className={styles.cardPopular}>
                <div className={styles.cards}>
                     <img src={frame93} alt="" /> 
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
           <div className={styles.cardPopular}>
                  <div className={styles.cards}>
                     <img src={frame90png} alt="" />
                  </div>
            </div>
        </SwiperSlide>
          <div className={styles.cPs}>
          </div>
          </Swiper>
           <div className={styles.tochki}>
             <img src={frame89} alt="" className={styles.tochki2}/>
           </div>
        </div>
    </section>
  )
}

export default Section1
