import { useLayoutEffect, useRef, useState } from "react";
import useNavigatorOnLine from "../../hooks/useNavigatorOnLine";
import styles from "./styles.module.scss";
import useTranslations from "../../hooks/useTranslations";
import { MehIcon, SmileIcon } from "lucide-react";

export default function NetworkStatus() {
  const isOnline = useNavigatorOnLine();
  const firstUpdate = useRef(true);
  const [message, setMessage] = useState({ msg: "", show: false });

  const { i18n } = useTranslations();
  const currentLang = i18n.language.slice(0, 2);

  useLayoutEffect(() => {
    if (firstUpdate.current) {
      firstUpdate.current = false;
      return;
    }
    isOnline
      ? setMessage(
          currentLang === "en"
            ? { msg: "You are back online", show: true }
            : { msg: "Vuelves a tener conexión", show: true }
        )
      : setMessage(
          currentLang === "en"
            ? { msg: "You are currently offline", show: true }
            : { msg: "Estás sin conexión", show: true }
        );
  }, [isOnline, currentLang]);

  return (
    message.show && (
      <div
        className={`${styles.networkMsg} ${
          isOnline ? styles.online : styles.offline
        }`}
      >
        <span>
          {isOnline ? <SmileIcon size={20} /> : <MehIcon size={20} />}
        </span>
        <p>{message.msg}</p>
      </div>
    )
  );
}
