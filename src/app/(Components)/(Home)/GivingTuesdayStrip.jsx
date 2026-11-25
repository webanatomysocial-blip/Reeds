import Image from "next/image";
import styles from "./GivingTuesdayStrip.module.css";

const messages = [
  <>
    GivingTuesday reminds us that generosity goes beyond donations—it is also
    about kindness, compassion and hope.
  </>,
  <>
    On this GivingTuesday, join us in creating opportunities for rural
    communities to build brighter futures.
  </>,
  <>
    We are grateful to everyone who makes our mission of{" "}
    <em>Improving Rural Life</em> possible.
  </>,
];

function MessageGroup({ hidden = false }) {
  return (
    <div className={styles.messageGroup} aria-hidden={hidden || undefined}>
      {messages.map((message, index) => (
        <p className={styles.message} key={index}>
          {message}
        </p>
      ))}
    </div>
  );
}

export default function GivingTuesdayStrip() {
  return (
    <section className={styles.section} aria-label="REEDS GivingTuesday announcement">
      <div className={styles.background} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.intro}>
          <a
            className={styles.givingTuesdayLink}
            href="https://www.givingtuesday.org/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the GivingTuesday website"
          >
            <Image
              className={styles.givingTuesdayLogo}
              src="/assets/GivingTuesday/giving-tuesday-logo.png"
              alt="GivingTuesday"
              width={330}
              height={138}
            />
          </a>
          <div className={styles.eventDetails}>
            <time dateTime="2026-12-01">1 December 2026</time>
            <strong>A Celebration of Generosity</strong>
          </div>
        </div>

        <div className={styles.marquee}>
          <div className={styles.track}>
            <MessageGroup />
            <MessageGroup hidden />
          </div>
        </div>

        <div className={styles.actions}>
          <strong className={styles.actionHeading}>
            Your generosity can make a difference.
          </strong>
          <div className={styles.buttonRow}>
            <a
              className={styles.primaryButton}
              href="https://pages.razorpay.com/pl_PHFMC4XHiUK8KC/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              Give from India
            </a>
            <a
              className={styles.secondaryButton}
              href="https://cafa.iphiview.com/cafa/GiveNow/DonorAdvisedGiftForm/tabid/618/dispatch/dag_id$459944_hash$ae141b1fa48ba60833b65cb2a20dd66c808cbb82"
              target="_blank"
              rel="noopener noreferrer"
            >
              Give from the USA
            </a>
          </div>
          <a
            className={styles.reedsLink}
            href="https://www.reeds.in/"
            aria-label="REEDS website"
          >
            <Image
              className={styles.reedsLogo}
              src="/assets/GivingTuesday/reeds-logo.png"
              alt="REEDS – Improving Rural Life"
              width={2048}
              height={908}
            />
          </a>
        </div>
      </div>

      <p className={styles.attribution}>
        REEDS participates in GivingTuesday, a global celebration of generosity.
        GivingTuesday logo courtesy of{" "}
        <a
          href="https://www.givingtuesday.org/logos/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GivingTuesday
        </a>
        .
      </p>
    </section>
  );
}

