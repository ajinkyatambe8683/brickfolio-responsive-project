import styles from "./MoneyBackSection.module.css";
import leftShape from "../../assets/left-side.png";
import rightShape from "../../assets/right-side.png";

const MoneyBackSection = () => {
  return (
    <section className={styles.section}>
      <img src={leftShape} alt="" className={styles.leftShape} />
      <img src={rightShape} alt="" className={styles.rightShape} />

      <div className={styles.content}>
        <h2 className={styles.title}>100% Money-Back</h2>

        <p className={styles.description}>
          Your ₹99 ensures a dedicated consultant for your one-on-one session.{" "}
          <strong>But here’s the best part</strong> if you schedule and attend
          the meeting,
        </p>

        <div className={styles.refundBox}>We’ll refund the full amount!</div>

        <p className={styles.note}>It’s a win-win</p>

        <button className={styles.cta}>Book My Consultation for ₹99</button>
      </div>
    </section>
  );
};

export default MoneyBackSection;