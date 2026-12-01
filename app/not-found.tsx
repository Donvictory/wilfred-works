import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="gutter py-24 md:py-36">
      <h1 className="font-display text-[clamp(4rem,12vw,10rem)] font-extrabold leading-[0.85]">
        Nothing built here yet
      </h1>
      <p className="mt-6 max-w-md text-xl text-mortar">
        This page does not exist. It may have moved, or the link has a typo.
      </p>
      <ButtonLink href="/" className="mt-8">
        Go to the homepage
      </ButtonLink>
    </section>
  );
}
