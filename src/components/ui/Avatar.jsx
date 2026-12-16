import avatarImage from "../../assets/avatar.svg";
import clsx from "../../lib/clsx";
import styles from "./Avatar.module.css";

export default function Avatar({ size = 40, alt = "", className }) {
  return (
    <img
      src={avatarImage}
      alt={alt}
      width={size}
      height={size}
      className={clsx(styles.avatar, className)}
    />
  );
}
