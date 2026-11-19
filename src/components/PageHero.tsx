import Image from "next/image";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: { src: string; alt: string };
};

/** Opening of every inner page: a picture, the page title centred over it */
export default function PageHero({ eyebrow, title, intro, image }: Props) {
  return (
    <section className={`page-hero${image ? "" : " page-hero--plain"}`} aria-labelledby="page-title">
      {image ? (
        <div className="page-hero__media">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" quality={78} />
        </div>
      ) : null}
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="container page-hero__content">
        <p className="eyebrow page-hero__eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="display page-hero__title">
          {title}
        </h1>
        {intro ? <p className="page-hero__intro">{intro}</p> : null}
      </div>
    </section>
  );
}
