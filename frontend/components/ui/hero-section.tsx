import { STRAPI_BASE_URL } from "../../lib/strapi";
export function HeroSection({
  data,
}: {
  readonly data: {
    heading: string;
    subHeading: string;
    link: { href: string; label: string };
    image: { url: string; alternativeText: string };
  };
}) {
  if (!data) {
    return null;
  }

  const { heading, subHeading, link } = data;
  const imageUrl = data?.image?.url.startsWith("http")
    ? data.image.url
    : `${STRAPI_BASE_URL}${data.image.url}`;

  return (
    <section className="hero-section py-12">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="text-content md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">{heading}</h1>
          <p className="text-lg mb-6">{subHeading}</p>
          <a href={link.href} className="btn btn-primary">
            {link.label}
          </a>
        </div>
        {imageUrl && (
          <div className="image-content md:w-1/2 mt-8 md:mt-0">
            <img
              src={imageUrl}
              alt={data.image.alternativeText}
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>
        )}
      </div>
    </section>
  );
}
