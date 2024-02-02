import MagneticItem from "../../components/common/magneticItem/MagneticItem";
import RoundedButton from "../../components/common/roundedButton/RoundedButton";

import useTranslations from "../../hooks/useTranslations";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import styles from "./style.module.scss";
import MagneticRounded from "../common/magneticItem/MagneticRounded";

export default function ContactForm() {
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
    formState: { errors, isSubmitting },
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
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({
        "form-name": e.target.getAttribute("name"),
        ...data,
      }),
    })
      .then(() => console.log("success"))
      .catch((e) => console.log("Error :", e));
    // try {
    //   await new Promise((resolve) => setTimeout(resolve, 1000));
    //   console.log(data);
    // } catch (error) {
    //   console.log(error);
    // }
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
        <input
          {...register("comments")}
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
          <button disabled={isSubmitting} type="submit">
            {/* <MagneticItem>
              <RoundedButton
                bgColor="hsl(30 100% 50%)"
                className={styles.button}
              >
                <p>{t("page.contact.btnText")}</p>
              </RoundedButton>
            </MagneticItem> */}
            <MagneticRounded
              bgColor="hsl(30 100% 50%)"
              className={styles.buttonCircle}
            >
              {t("page.contact.btnText")}
            </MagneticRounded>
          </button>
        </div>
      </div>
    </form>
  );
}
