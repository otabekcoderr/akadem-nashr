import promoBookImg from "../assets/promoBookImg.png";
function Promo() {
  return (
    <section id="aksiya" className="promo">
      <div className="promo-wrapper container">
        <div className="left-promo-wrapper">
          <div>
            <h4 className="title">Bolalar kitoblari uchun ajoyib aksiya!</h4>
          </div>
          <div className="promo-text-wrapper">
            <p className="title-text">
              Ertaklar, she’rlar, sarguzasht asarlar, fikrlashni o’stirish uchun
              turli mashq qo’llanmalari va komikslar.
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
  );
}

export default Promo;
