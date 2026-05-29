import styles from "./NumberSection.module.css";

import buyersIcon from "../../assets/buyers.png";
import ratingIcon from "../../assets/rating-icon.png";
import expertIcon from "../../assets/property.png";

const stats = [
  {
    icon: buyersIcon,
    value: "718,000+",
    label: "Happy Home Buyers",
  },
  {
    icon: ratingIcon,
    value: "4.7/5",
    label: "Avg Ratings",
  },
  {
    icon: expertIcon,
    value: "100+",
    label: "Property Expert",
  },
];

const NumbersSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Numbers that speak for themselves</h2>

        <div className={styles.stats}>
          {stats.map((item) => (
            <article className={styles.card} key={item.value}>
              <img src={item.icon} alt="" className={styles.icon} />
              <strong className={styles.value}>{item.value}</strong>
              <span className={styles.label}>{item.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumbersSection;