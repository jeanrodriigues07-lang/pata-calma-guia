import type { ReactNode } from "react";

type Props = {
  n: number;
  title: ReactNode;
  image: string;
  alt: string;
  eager?: boolean;
  children: ReactNode;
};

export default function NumberedBlock({ n, title, image, alt, eager, children }: Props) {
  return (
    <section className="grid grid-cols-1 gap-[22px] md:grid-cols-2 md:gap-[30px]">
      <div>
        <img
          src={image}
          alt={alt}
          width={1200}
          height={1200}
          loading={eager ? "eager" : "lazy"}
          className="aspect-square w-full object-cover"
        />
      </div>
      <div>
        <h2 className="mb-[22px] font-heading text-[21px] font-bold leading-[1.3] tracking-[0.6px] text-ink md:mb-[26px] md:mt-[2px] md:text-[24px] md:leading-[1.27]">
          <span className="text-brandred">{n}.</span> {title}
        </h2>
        <div className="adv-text">{children}</div>
      </div>
    </section>
  );
}
