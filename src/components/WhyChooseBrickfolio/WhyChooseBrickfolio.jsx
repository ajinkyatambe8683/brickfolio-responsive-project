import styles from "./WhyChooseBrickfolio.module.css";

import expertIcon from "../../assets/expert-property-consultants.png";
import supportIcon from "../../assets/personalised-support.png";
import processIcon from "../../assets/transparent-process.png";
import resultsIcon from "../../assets/proven-results.png";
import serviceIcon from "../../assets/post-sale-service.png";
import visitsIcon from "../../assets/free-site-visits.png";

const features = [
  {
    icon: expertIcon,
    title: "Expert Property Consultants",
    text: "Experienced consultants providing tailored advice and expert guidance through every step of your real estate journey.",
  },
  {
    icon: supportIcon,
    title: "Personalised Support",
    text: "Personalized support to meet your unique requirements, helping you find the perfect property with precision and care.",
  },
  {
    icon: processIcon,
    title: "Transparent Process",
    text: "A fully transparent process, keeping you informed at every stage, building trust and confidence in your investment.",
  },
  {
    icon: resultsIcon,
    title: "Proven Results",
    text: "Proven track record with successful deals and satisfied clients, delivering reliable results for all your real estate needs.",
  },
  {
    icon: serviceIcon,
    title: "Post-Sale Service",
    text: "Our commitment extends beyond purchase, offering post-sale services to ensure a seamless and stress-free transition into your new home.",
  },
  {
    icon: visitsIcon,
    title: "Free Site Visits",
    text: "Enjoy free site visits with our team to help you make informed decisions about your dream property.",
  },
];

const WhyChooseBrickfolio = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        Why Choose <strong>Brickfolio?</strong>
      </h2>

      <div className={styles.grid}>
        {features.map((item) => (
          <article className={styles.card} key={item.title}>
            <img src={item.icon} alt="" className={styles.icon} />

            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseBrickfolio;