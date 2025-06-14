import Image from 'next/image';
import styles from './header.module.scss'

export default function Logo() {
  return (
    <Image
      src="/img/logo.png"   // ruta relativa a /public
      alt="double logo"
      width={225}
      height={56}
      priority
      className={styles.logo}
    />
  );
}