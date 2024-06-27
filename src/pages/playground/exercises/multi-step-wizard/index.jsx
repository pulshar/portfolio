import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./styles.module.scss";
import usePreviousValue from "../../../../hooks/usePreviousValue";

export default function StepWizard() {
  const [step, setStep] = useState(1);
  const lineWidth = [0, 35, 65, 95];

  const prevStep = usePreviousValue(step);

  return (
    <div className={styles.exerciseWrapper}>
      <div className={styles.formBg}>
        <div className={styles.headerWrapper}>
          <div className={styles.headerRelative}>
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: step <= 4 ? lineWidth[step - 1] + "%" : "100%",
              }}
              transition={{
                duration: 0.2,
                delay: prevStep < step && 0.5,
                type: "tween",
                ease: "easeOut",
              }}
              className={styles.line}
            ></motion.div>
            <div className={styles.header}>
              <Step step={1} currentStep={step} />
              <Step step={2} currentStep={step} />
              <Step step={3} currentStep={step} />
              <Step step={4} currentStep={step} />
            </div>
          </div>
        </div>
        <div className={styles.body}>
          <div>
            <div className={styles.dummyHeader} />
            <div className={styles.dummyBody}>
              <div className={styles.dummyLine} />
              <div className={styles.dummyLine} />
              <div className={styles.dummyLine} />
            </div>
          </div>

          <div className={styles.footer}>
            <button
              onClick={() => setStep(step < 2 ? step : step - 1)}
              className={`${styles.btnBack} ${
                step === 1 ? styles.disabled : ""
              }`}
            >
              Back
            </button>
            <button
              onClick={() => setStep(step > 4 ? step : step + 1)}
              className={`${styles.btnNext} ${step > 4 ? styles.disabled : ""}`}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ step, currentStep }) {
  const status =
    currentStep === step
      ? "active"
      : currentStep < step
      ? "inactive"
      : "complete";

  return (
    <motion.div animate={status} className={styles.step}>
      <motion.div
        variants={{
          inactive: { scale: 1, opacity: 0, transition: { duration: 0.2 } },
          active: { scale: 1, opacity: 1, transition: { duration: 0.2 } },
          complete: { scale: 1.25, opacity: 0.3 },
        }}
        transition={{ duration: 0.5 }}
        className={styles.outer}
      ></motion.div>

      <motion.div
        initial={false}
        variants={{
          inactive: {
            backgroundColor: "var(--clr-bg-solid)",
            borderColor: "var(--clr-text-100)",
            color: "var(--clr-text-100)",
            opacity: 0.2,
          },
          active: {
            backgroundColor: "var(--clr-bg-solid)",
            borderColor: "var(--clr-text-100)",
            color: "var(--clr-text-100)",
            opacity: 0.8,
          },
          complete: {
            backgroundColor: "var(--clr-text-100)",
            borderColor: "var(--clr-text-100)",
            color: "var(--clr-bg-solid)",
            opacity: 1,
          },
        }}
        transition={{ duration: 0.2 }}
        className={styles.inner}
      >
        <div className={styles.innerContent}>
          {status === "complete" ? (
            <CheckIcon className={styles.icon} />
          ) : (
            <span>{step}</span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CheckIcon(props) {
  return (
    <svg
      {...props}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.3,
          delay: 0.2,
          type: "tween",
          ease: "easeOut",
        }}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
