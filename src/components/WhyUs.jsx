function WhyUs() {
  return (
    <>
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
                  Akademnashr.uz saytidan o’zingizga yoqqan kitobni sodda usulda
                  buyurtma qila olasiz.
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
                  Trenddagi eng ommabop, turli auditoriyalarga mo’ljallangan har
                  xil janrdagi kitoblarni topa olasiz.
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
                  O’zbekistonning ixtiyoriy hududiga 3 ish kuni ichida, xalqaro
                  buyurtmalarni 10 ish kuni ichida yetkazib beriladi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyUs