import styles from "./StickyOfferBar.module.css";
import offerBg from "../../assets/blackbag.png";

const StickyOfferBar = () => {
  return (
    <section className={styles.section}>
      <div className={styles.offerBar}>
        <img src={offerBg} alt="" className={styles.bgImage} />

        <div className={styles.priceBlock}>
          <div className={styles.priceRow}>
            <span className={styles.currentPrice}>₹99</span>
            <span className={styles.oldPrice}>499/-</span>
          </div>

          <p className={styles.caption}>Limited Appointments Lefts</p>
        </div>

        <button className={styles.button}>Schedule Now</button>
      </div>
    </section>
  );
};

export default StickyOfferBar;