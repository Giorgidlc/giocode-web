import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <section className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerImage}>
        <Link href="/" aria-label="Volver a la página principal">
          <Image
            src="/giocode_logo.png"
            alt="Hero Graph"
            width={159}
            height={40}
            style={{ objectFit: "contain" }}
          />
        </Link>

        </div>
        <nav className={styles.footerLinks}>
          <Link href="/privacidad">Política de Privacidad</Link>
          <Link href="/aviso-legal">Aviso Legal</Link>
        </nav>
        <p>© 2026 Giocode. Todos los derechos reservados.</p>
      </div>

      <div className={styles.subvencion}>
        <div className={styles.subvencionLogos}>
          <Image
            src="/logos/mtes-sepe.webp"
            alt="Ministerio de Trabajo y Economía Social · SEPE"
            width={1811}
            height={500}
            sizes="150px"
            className={styles.logoSepe}
          />
          <Image
            src="/logos/jcyl.webp"
            alt="Junta de Castilla y León"
            width={1194}
            height={748}
            sizes="64px"
            className={styles.logoJcyl}
          />
        </div>
        <p className={styles.subvencionTexto}>
          <strong>Fomento del autoempleo en Castilla y León, para el año 2026.</strong>{" "}
          Esta actividad económica ha sido subvencionada al amparo de la Orden
          IEM/757/2025, de 10 de julio, de la Consejería de Industria, Comercio y
          Empleo, por la que se establecen las bases reguladoras de las subvenciones
          destinadas a fomentar el autoempleo, en la Comunidad de Castilla y León.{" "}
          <em>Objetivo: Conseguir un empleo y formación de calidad.</em>
        </p>
      </div>
    </section>
  );
}