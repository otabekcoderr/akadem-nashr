import contentBookImg from "../assets/content-book-img.png";
import Button from "./Buttons";
function Header() {
  return (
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
          <Button text={"Ro'yxatdan o'tish"} type="blue"></Button>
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
                <Button text={"Buyurtma berish"}></Button>
              </div>
            </div>
          </div>
          <div className="right-wrapper">
            <img src={contentBookImg} alt="conent book img" />
          </div>
        </div>
      </section>
    </header>
  );
}

export default Header