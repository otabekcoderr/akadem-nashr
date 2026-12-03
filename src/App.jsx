// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import contentBookImg from "./assets/content-book-img.png";
import promoBookImg from "./assets/promoBookImg.png";
import "./App.css";

function App() {
  return (
    <>
      <header id="bosh_sahifa">
        <nav className="nav-wrapper container">
          <div className="nav-logo">
            <img
              className="site-logo"
              src="./akademnashr-logo 1.svg"
              alt="site logo"
            />
            <p className="site-name">
              Akadem<span>nashr</span>
            </p>
          </div>
          <div className="nav-bar">
            <ul className="nav-list">
              <li>
                <a href="#bosh_sahifa">Bosh sahifa</a>
              </li>
              <li>
                <a href="#kitoblar">Kitoblar</a>
              </li>
              <li>
                <a href="#aksiya">Aksiyalar</a>
              </li>
              <li>
                <a href="#aloqa">Kontaktlar</a>
              </li>
            </ul>
            <button className="sign-btn">Ro'yxatdan o'tish</button>
          </div>
        </nav>
        <section className="entering">
          <div className="content container">
            <div className="left-wrapper ">
              <div className="title-wrapper">
                <div className="hero-line">
                  <img src="./hero-line.svg" alt="hero line" />
                </div>
                <div>
                  <h1 className="title">Pythonda dasturlash asoslari</h1>
                </div>
                <div>
                  <p className="title-text">
                    Dasturlash asoslariga oid o‘zbek tilidagi ilk eng mukammal
                    qo‘llanma. Kitobning har bir bo‘limi uchun maxsus video
                    darslar yozilgan bo‘lib, ularga kitobda ko‘rsatilgan QR kod
                    orqali o‘tish mumkin.
                  </p>
                </div>
                <div>
                  <button className="buy-btn">Buyurtma berish</button>
                </div>
              </div>
            </div>
            <div className="right-wrapper">
              <img src={contentBookImg} alt="conent book img" />
            </div>
          </div>
        </section>
      </header>
      <main>
        {/* whyus */}
        <section id="kitoblar" className="whyUs">
          <div className="top-wrapper container">
            <div className="hero-line_2">
              <img src="./hero-line.svg" alt="hero line svg" />
            </div>
            <div className="whyUs_Text">
              <h2 className="whyuse-text">Nega aynan Akademnashr?</h2>
            </div>
            <div className="dominant-wrapper">
              <div className="feature-item">
                <div className="feature-icon">
                  <img src="./dominat_1.svg" alt="Oson buyurtma qilish" />
                </div>
                <div className="feature-content">
                  <h4 className="feature-title">Oson buyurtma qilish</h4>
                  <p className="feature-text">
                    Akademnashr.uz saytidan o’zingizga yoqqan kitobni sodda
                    usulda buyurtma qila olasiz.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <img src="./dominat_2.svg" alt="Eng sara kitoblar" />
                </div>
                <div className="feature-content">
                  <h4 className="feature-title">Eng sara kitoblar</h4>
                  <p className="feature-text">
                    Trenddagi eng ommabop, turli auditoriyalarga mo’ljallangan
                    har xil janrdagi kitoblarni topa olasiz.
                  </p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <img src="./dominant-3.svg" alt="Tez yetkazib berish" />
                </div>
                <div className="feature-content">
                  <h4 className="feature-title">Tez yetkazib berish</h4>
                  <p className="feature-text">
                    O’zbekistonning ixtiyoriy hududiga 3 ish kuni ichida,
                    xalqaro buyurtmalarni 10 ish kuni ichida yetkazib beriladi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* promo */}
        <section id="aksiya" className="promo">
          <div className="promo-wrapper container">
            <div className="left-promo-wrapper">
              <div>
                <h4 className="title">
                  Bolalar kitoblari uchun ajoyib aksiya!
                </h4>
              </div>
              <div className="promo-text-wrapper">
                <p className="title-text">
                  Ertaklar, she’rlar, sarguzasht asarlar, fikrlashni o’stirish
                  uchun turli mashq qo’llanmalari va komikslar.
                </p>
                <p className="title-text">
                  Aksiyadagi eng katta to’plamda <span>50 ta kitob</span>ni{" "}
                  <span>350 ming</span> so’mga (aslida 383 ming so’m) sotib
                  olishingiz mumkin.
                </p>
              </div>
              <div>
                <button className="buy-btn">Buyurtma berish</button>
              </div>
            </div>

            <div className="right-promo-wrapper">
              <img src={promoBookImg} alt="" />
            </div>
          </div>
        </section>
      </main>
      <footer>
        <section id="aloqa" className="footer-section ">
          <div className="footer-wrapper container">
            <div className="logo_social">
              <div className="logo">
                <a href="#bosh_sahifa">

                <img
                  className="site-logo"
                  src="./akademnashr-logo 1.svg"
                  alt="site logo"
                  />
                <p className="site-name">
                  Akadem<span>nashr</span>
                </p>
                  </a>
              </div>

              <div className="social">
                <div>
                  <img src="./icon-telegram.svg" alt="icon telegram" />
                </div>
                <div>
                  <img src="./icon-facebook.svg" alt="icon facebook" />
                </div>
                <div>
                  <img src="./icon-instagram.svg" alt="icon instagram" />
                </div>
              </div>
            </div>
            <div className="big-line">
              <img src="./line-2.svg" alt="line 2" />
            </div>
            {/* footer-link-wrapper  */}
            <div className="footer-links-wrapper">
              {/* 1-ustun */}
              <ul className="footer-list">
                <li>
                  <a href="#">Bosh sahifa</a>
                </li>
                <li>
                  <a href="#">Kitoblar</a>
                </li>
                <li>
                  <a href="#">Aksiyalar</a>
                </li>
                <li>
                  <a href="#">Yangiliklar</a>
                </li>
                <li>
                  <a href="#">Kontaktlar</a>
                </li>
              </ul>

              {/* 2-ustun */}
              <ul className="footer-list">
                <li>
                  <a href="#">Ilmiy nashrlar</a>
                </li>
                <li>
                  <a href="#">Ilmiy-ommabop nashrlar</a>
                </li>
                <li>
                  <a href="#">Ma’rifiy nashrlar</a>
                </li>
                <li>
                  <a href="#">Lug‘atlar</a>
                </li>
                <li>
                  <a href="#">Adabiy-badiiy nashrlar</a>
                </li>
                <li>
                  <a href="#">Abituriyentlar uchun</a>
                </li>
                <li>
                  <a href="#">Bolalar uchun</a>
                </li>
              </ul>

              {/* 3-ustun */}
              <ul className="footer-list">
                <li>
                  <a href="#">Ko‘p so‘raladigan savollar</a>
                </li>
                <li>
                  <a href="#">Yetkazib berish haqida</a>
                </li>
                <li>
                  <a href="#">To‘lov usullari haqida</a>
                </li>
              </ul>

              {/* 4-ustun */}
              <ul className="footer-list">
                <li>
                  <a href="#">Bo‘sh ish o‘rinlari</a>
                </li>
                <li>
                  <a href="#">Biz bilan bog‘lanish</a>
                </li>
                <li>
                  <a href="#">Maxfiylik nizomi</a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </footer>
    </>
  );
}

export default App;
