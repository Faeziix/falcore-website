import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./case-study.module.css";
import type { Shot } from "./types";

type ShotViewProps = {
  shot: Shot;
  sizes: string;
  ratio?: string;
  preload?: boolean;
  className?: string;
};

export function ShotView({ shot, sizes, ratio, preload = false, className }: ShotViewProps) {
  const { image, frame = "browser", host, label } = shot;
  const ratioStyle = ratio ? ({ "--shot-ratio": ratio } as CSSProperties) : undefined;
  const picture = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={preload}
      quality={90}
      className={ratio ? styles.shotFill : styles.shotImage}
    />
  );

  const body =
    frame === "browser" ? (
      <div className={styles.browser}>
        <div className={styles.browserBar} aria-hidden>
          <span className={styles.browserDots}>
            <i />
            <i />
            <i />
          </span>
          {host ? <span className={styles.browserHost}>{host}</span> : null}
        </div>
        <div className={ratio ? styles.ratioBox : undefined} style={ratioStyle}>
          {picture}
        </div>
      </div>
    ) : frame === "phone" ? (
      <div className={styles.phone}>
        <div className={styles.phoneScreen} style={ratioStyle}>
          {picture}
        </div>
      </div>
    ) : (
      <div className={`${styles.plain} ${ratio ? styles.ratioBox : ""}`} style={ratioStyle}>
        {picture}
      </div>
    );

  return (
    <figure className={`${styles.shot} ${className ?? ""}`}>
      {body}
      {label ? <figcaption className={styles.shotLabel}>{label}</figcaption> : null}
    </figure>
  );
}
