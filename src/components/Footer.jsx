function Footer() {
  return (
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
  );
}

export default Footer
