import Image from "next/image";
import Link from "next/link";
import type { Residence } from "@/config/residences";

/** A residence in a list: its photograph when there is one, otherwise its name set large */
export default function ResidenceCard({ residence }: { residence: Residence }) {
  const image = residence.images[0];
  return (
    <Link href={`/residences/${residence.slug}`} className={`res-card${image ? "" : " res-card--type"}`}>
      {image ? (
        <span className="res-card__media">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" quality={78} />
        </span>
      ) : (
        <span className="res-card__mark" aria-hidden="true">
          {residence.name}
        </span>
      )}
      <span className="res-card__glass">
        <span className="res-card__area">{residence.area}</span>
        <span className="res-card__name">{residence.name}</span>
        <span className="res-card__homes">{residence.homes}</span>
        {residence.priceFrom ? <span className="res-card__price">From {residence.priceFrom}</span> : null}
      </span>
    </Link>
  );
}
