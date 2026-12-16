import Image from "next/image";
import styles from "./site-preview.module.css";

type SitePreviewProps = {
  src: string;
  width: number;
  height: number;
  host: string;
  preload?: boolean;
};

export function SitePreview({ src, width, height, host, preload = false }: SitePreviewProps) {
  return (
    <div className={styles.browser} aria-hidden>
      <div className={styles.bar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.host}>{host}</span>
        <span className={styles.published}>
          <i />
          Published
        </span>
      </div>
      <Image src={src} alt="" width={width} height={height} sizes="(min-width: 72rem) 46rem, 92vw" preload={preload} className={styles.shot} />
    </div>
  );
}
