import styles from "./WhatYouGet.module.css";
import consultationImage from "../../assets/consultation-meeting.png";
import orangeCircle from "../../assets/orange-icon.png";
import calendarIcon from "../../assets/calendar.png";

const benefits = [
  "A personalised consultation to simplify the home-buying process.",
  "Guidance on taxes, fees, and hidden costs.",
  "A clear understanding of loan options and financing plans.",
  "Market analysis to help you assess property value.",
  "Answers to any specific questions you have about your home-buying journey.",
];

const WhatYouGet = () => {
  return (
    <section className={styles.section}>
      <div className={styles.leftBlock}>
        <h2 className={styles.title}>What You’ll Get for ₹99</h2>

        <div className={styles.list}>
          {benefits.map((item) => (
            <div className={styles.listItem} key={item}>
              <span className={styles.iconWrap}>
                <img src={orangeCircle} alt="" className={styles.circleIcon} />
                <img
                  src={calendarIcon}
                  alt=""
                  className={styles.calendarIcon}
                />
              </span>

              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <img
        src={consultationImage}
        alt="Business consultation"
        className={styles.image}
      />
    </section>
  );
};

export default WhatYouGet;