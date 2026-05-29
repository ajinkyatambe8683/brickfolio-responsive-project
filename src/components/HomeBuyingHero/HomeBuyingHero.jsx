import styles from "./HomeBuyingHero.module.css";
import homeBuyingExpert from "../../assets/home-buying-expert.png";

const HomeBuyingHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.leftContent}>
        <h1 className={styles.heading}>
          Tired of Confusing <span>Home-Buying Processes?</span> Taxes, Fees, &
          Hidden Costs Holding You Back?
        </h1>

        <p className={styles.description}>
          In this consultation, <strong>Gain Expert Guidance</strong> to make
          informed <strong>Home Buying Decisions</strong>, avoid hidden costs,
          and <strong>Buy Confidently.</strong>
        </p>

        <button className={styles.cta}>Book Now for ₹99</button>
      </div>

      <img
        src={homeBuyingExpert}
        alt="Home buying expert"
        className={styles.heroImage}
      />
    </section>
  );
};

export default HomeBuyingHero;