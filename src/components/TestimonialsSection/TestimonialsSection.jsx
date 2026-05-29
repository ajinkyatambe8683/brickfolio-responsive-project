import styles from "./TestimonialsSection.module.css";

import rituAvatar from "../../assets/ritu.png";
import preranaAvatar from "../../assets/prerna.png";
import umeshAvatar from "../../assets/umesh.png";
import fiveStars from "../../assets/fivestar.png";
import googleG from "../../assets/google-logo.png";

const testimonials = [
  {
    text: "I had a fantastic experience with Brickfolio, largely due to Himanshu kumar. He was clear in explaining the next steps of the bank procedure and kept me updated about the referral bonus until I received it. His professionalism and support made the process much smoother. Highly recommend!",
    name: "Ritu sharma",
    avatar: rituAvatar,
    time: "3 weeks ago",
  },
  {
    text: "I have a good experience with Brickfolio abd specially would like to thank Chirag for helping us at each step to buy our home. He was polite and very sincere towards resolving the issues whatever we had during search of the property. He was always one call away to deal with any of our concerns. Highly recommend",
    name: "PRERANA CHAVAN",
    avatar: preranaAvatar,
    time: "2 weeks ago",
  },
  {
    text: "We had a good experience with Brickfolio. All team members like Onkar, Nipun, Saswata hold very good information about the market. They are very polite and ready for resolving the issues whatever we had during search of the property. Highly recommended!",
    name: "umesh agrawal",
    avatar: umeshAvatar,
    time: "",
  },
];

const TestimonialsSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.left}>
        <h2 className={styles.title}>Testimonials</h2>

        <div className={styles.ratingCard}>
          <div className={styles.ratingValue}>4.7</div>

          <div className={styles.googleBlock}>
            <div className={styles.googleText}>Google</div>
            <div className={styles.ratingLabel}>average rating</div>
            <img src={googleG} alt="Google" className={styles.googleLogo} />
          </div>

          <img src={fiveStars} alt="" className={styles.ratingStars} />
        </div>
      </div>

      <div className={styles.testimonialList}>
        {testimonials.map((item) => (
          <article className={styles.testimonialCard} key={item.name}>
            <p className={styles.review}>{item.text}</p>

            <div className={styles.authorRow}>
              <img src={item.avatar} alt="" className={styles.avatar} />

              <div className={styles.authorMeta}>
                <span className={styles.name}>{item.name}</span>

                <span className={styles.authorStars}>
                  <img
                    src={fiveStars}
                    alt=""
                    className={styles.authorStarsImg}
                  />
                  {item.time && <small>{item.time}</small>}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;