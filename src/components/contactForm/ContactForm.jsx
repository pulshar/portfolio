// import MagneticItem from "../../components/common/magneticItem/MagneticItem";
// import RoundedButton from "../../components/common/roundedButton/RoundedButton";

import useTranslations from "../../hooks/useTranslations";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import styles from "./style.module.scss";
import MagneticRounded from "../common/magneticItem/MagneticRounded";
import { useState } from "react";

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [serverError, setServerError] = useState(null);
  const { t } = useTranslations();

  const errorName = t("page.contact.errorName");
  const errorEmail = t("page.contact.errorEmail");
  const errorComments = t("page.contact.errorComments");

  const schema = z.object({
    name: z.string().min(3, errorName),
    email: z.string().email({ message: errorEmail }),
    comments: z.string().min(5, errorComments),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const encode = (data) => {
    return Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
      )
      .join("&");
  };

  const onSubmit = async (data, e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": e.target.getAttribute("name"),
          ...data,
        }),
      });
      await new Promise((resolve) => setTimeout(resolve, 1000));
      reset();
      setIsSending(false);
      setIsSent(true);
    } catch (error) {
      setServerError("Server issues");
    }
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(onSubmit)}
      name="contact"
      method="POST"
      data-netlify="true"
    >
      <input type="hidden" name="form-name" value="contact" />
      <div className={styles.formRow}>
        <label htmlFor="name">{t("page.contact.labelName")}</label>
        <input
          {...register("name")}
          type="text"
          placeholder={t("page.contact.placeholderName")}
          id="name"
          name="name"
        />
        {errors.name && (
          <div className={styles.error}>{errors.name.message}</div>
        )}
      </div>
      <div className={styles.formRow}>
        <label htmlFor="email">{t("page.contact.labelEmail")}</label>
        <input
          {...register("email")}
          type="text"
          placeholder={t("page.contact.placeholderEmail")}
          id="email"
          name="email"
        />
        {errors.email && (
          <div className={styles.error}>{errors.email.message}</div>
        )}
      </div>
      <div className={styles.formRow}>
        <label htmlFor="comments">{t("page.contact.labelComments")}</label>
        <textarea
          {...register("comments")}
          maxLength={220}
          type="text"
          placeholder={t("page.contact.placeholderComments")}
          id="comments"
          name="comments"
        />
        {errors.comments && (
          <div className={styles.error}>{errors.comments.message}</div>
        )}
      </div>
      <div className={styles.buttonWrapper}>
        <div className={styles.line}></div>
        <div className={styles.buttonContainer}>
          <button disabled={isSending || isSent} type="submit">
            {/* <MagneticItem>
              <RoundedButton
                bgColor="hsl(30 100% 50%)"
                className={styles.button}
              >
                <p>{t("page.contact.btnText")}</p>
              </RoundedButton>
            </MagneticItem> */}
            <MagneticRounded
              bgColor="var(--clr-brand)"
              bgColorHover="var(--clr-brand-hover)"
              className={styles.buttonCircle}
              isSticky
            >
              {isSent
                ? t("page.contact.btnTextSent")
                : isSending
                ? t("page.contact.btnTextSending")
                : t("page.contact.btnText")}
              {serverError && serverError}
            </MagneticRounded>
          </button>
        </div>
      </div>
    </form>
  );
}
