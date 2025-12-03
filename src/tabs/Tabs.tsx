import { useState } from 'react';
import styles from './Tabs.module.css';
import listPng from '../../public/List.png'
import appleImg from '../../public/AppleLogo.png'
import raphaelImg from "../../public/raphael_ipad.png"
import linkmarginImg from '../../public/Link_margin.png'
import headsetImg from '../../public/Headset.png'
import minguteImg from '../../public/mingcute_game-2-line.png'
import phoneImg from '../../public/Phone.png'
import hauseImg from '../../public/fa7-regular_house.png'
import linkPng from '../../public/Link.png'
import link1Png from '../../public/Link (1).png'
import phone1Png from '../../public/Phone (1).png'
import icPng from '../../public/ic_outline-apple.png'
import phone2Png from '../../public/Phone (2).png'
import stremlineImg from '../../public/streamline-ultimate_phone-mobile-device-iphone-x-2-bold.png'
import samsungImg from '../../public/simple-icons_samsung.png'
import keyboardPng from '../../public/mdi_keyboard.png'
import vectorPng from '../../public/Vector.png'

const BurgerMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const handleMouseEnter = () => {
    setIsMenuOpen(true);
  };
  const handleMouseLeave = () => {
    setIsMenuOpen(false);
    setActiveCategory(null);
  };
  return (
    <div 
      className={styles.menuWrapper} 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.iconBar}>
           <div className={styles.iconItem1} >
              <img src={listPng} alt="Иконка 1" />
            </div>
      <div className={styles.icons}>
        <div className={styles.iconItem}>
          <img src={appleImg} alt="Иконка 2" />
        </div>
        <div className={styles.iconItem}>
          <img src={raphaelImg} alt="Иконка 3" />
        </div>
        <div className={styles.iconItem}>
          <img src={linkmarginImg} alt="Иконка 4" />
        </div>
        <div className={styles.iconItem}>
          <img src={headsetImg} alt="Иконка 5" />
        </div>
        <div className={styles.iconItem}>
          <img src={minguteImg} alt="Иконка 6" />
        </div>
        <div className={styles.iconItem}>
          <img src={phoneImg} alt="Иконка 7" />
        </div>
        <div className={styles.iconItem}>
          <img src={hauseImg} alt="Иконка 8" />
        </div>
        <div className={styles.iconItem}>
          <img src={linkPng} alt="Иконка 9" />
        </div>
        <div className={styles.iconItem}>
          <img src={link1Png} alt="Иконка 10" />
        </div>
        <div className={styles.iconItem}>
          <img src={phone1Png} alt="Иконка 11" />
        </div>
        <div className={styles.iconItem}>
          <img src={icPng} alt="Иконка 12" />
        </div>
        <div className={styles.iconItem}>
          <img src={phone2Png} alt="Иконка 13" />
        </div>
        <div className={styles.iconItem}>
          <img src={stremlineImg} alt="Иконка 14" />
        </div>
        <div className={styles.iconItem}>
          <img src={phone1Png} alt="Иконка 15" />
        </div>
        <div className={styles.iconItem}>
          <img src={samsungImg} alt="Иконка 16" />
        </div>
        <div className={styles.iconItem}>
          <img src={keyboardPng} alt="Иконка 17" />
        </div>
        <div className={styles.iconItem}>
          <img src={phone2Png} alt="Иконка 18" />
        </div>
        </div>
      </div>
      <div className={`${styles.categoriesMenu} ${isMenuOpen ? styles.visible : ''}`}>
        <ul className={styles.mainCategories}>
          <li className={`${styles.categoryItem} ${activeCategory === 'smartphones' ? styles.active : ''}`}onMouseEnter={() => setActiveCategory('smartphones')}onMouseLeave={() => setActiveCategory(null)}>
            Смартфоны<img src={vectorPng} alt="" className={styles.vectorPng} />      
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'tablets' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('tablets')}
            onMouseLeave={() => setActiveCategory(null)}
          >
            Планшеты<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'smartwatch' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('smartwatch')}
            onMouseLeave={() => setActiveCategory(null)}
          >
            Умные часы<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
           <li 
            className={`${styles.categoryItem} ${activeCategory === 'headphones' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('headphones')}
            onMouseLeave={() => setActiveCategory(null)}
          >
            Наушники <img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
           <li 
            className={`${styles.categoryItem} ${activeCategory === 'playconsole' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('playconsole')}
            onMouseLeave={() => setActiveCategory(null)}
          >Игры и консоли<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'portativ' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('portativ')}
            onMouseLeave={() => setActiveCategory(null)}
          >Портативная окустика<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'smarthause' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('smarthause')}
            onMouseLeave={() => setActiveCategory(null)}
          >Умный дом<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'mac' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('mac')}
            onMouseLeave={() => setActiveCategory(null)}
          >Mac<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'iphone' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('iphone')}
            onMouseLeave={() => setActiveCategory(null)}
          >iPhone<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
           <li 
            className={`${styles.categoryItem} ${activeCategory === 'watch' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('watch')}
            onMouseLeave={() => setActiveCategory(null)}
          >Watch<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
           <li 
            className={`${styles.categoryItem} ${activeCategory === 'apple' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('apple')}
            onMouseLeave={() => setActiveCategory(null)}
          >Apple<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'airpods' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('airpods')}
            onMouseLeave={() => setActiveCategory(null)}
          >AirPods<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'acsessuar' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('acsessuar')}
            onMouseLeave={() => setActiveCategory(null)}
          >Аксесуары Apple<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'chehol' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('chehol')}
            onMouseLeave={() => setActiveCategory(null)}
          >Чехлы и защита<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'remeshki' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('remeshki')}
            onMouseLeave={() => setActiveCategory(null)}
          >Ремешки<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'claviature' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('claviature')}
            onMouseLeave={() => setActiveCategory(null)}
          >Клавиатуры,мышки,стилусы<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'pitanie' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('pitanie')}
            onMouseLeave={() => setActiveCategory(null)}
          >Питание и кабели<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'derjatel' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('derjatel')}
            onMouseLeave={() => setActiveCategory(null)}
          >Держатели для устройств<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'derjatel' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('derjatel')}
            onMouseLeave={() => setActiveCategory(null)}
          >Держатели для устройств<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
          <li 
            className={`${styles.categoryItem} ${activeCategory === 'treker' ? styles.active : ''}`}
            onMouseEnter={() => setActiveCategory('treker')}
            onMouseLeave={() => setActiveCategory(null)}
          >Поисковые трекеры<img src={vectorPng} alt="" className={styles.vectorPng} />
          </li>
        </ul>
        </div>
      <div className={`${styles.subCategoriesMenu} ${activeCategory ? styles.visible : ''}`}>
        {activeCategory === 'smartphones' && (
          <ul className={styles.subCategoriesList}>
            <li>Iphone 15</li>
            <li>Iphone 16</li>
            <li>Iphone 14</li>
          </ul>
        )}
        {activeCategory === 'tablets' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
          </ul>
        )}
        {activeCategory === 'smartwatch' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
          </ul>
        )}
        {activeCategory === 'headphones' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
             <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'playconsole' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'portativ' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
          </ul>
        )}
        {activeCategory === 'mac' && (
         <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Air</li>
          </ul>
        )}
        {activeCategory === 'iphone' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'watch' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'apple' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
             <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'airpods' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'acsessuar' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
             <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'chehol' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
         {activeCategory === 'remeshki' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
             <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
         {activeCategory === 'claviature' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
         {activeCategory === 'pitanie' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
         {activeCategory === 'derjatel' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
         {activeCategory === 'derjatel' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
        {activeCategory === 'treker' && (
          <ul className={styles.subCategoriesList}>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Air</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
            <li>iPad Pro</li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default BurgerMenu;