import { IdParams } from "@/types";
import SingleBlog from "@/components/view/single-blog";
import { envs, PlanText } from "@/lib";
import Script from "next/script";

const fetchBlog = async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${id}`, {
    cache: "no-cache",
  });

  const data = await res.json();
  return data?.data || {};
};

export async function generateMetadata({ params }: IdParams): Promise<any> {
  const { id } = await params;
  const blogItem = await fetchBlog(id);

  const { title, description: text, image } = blogItem || {};
  const description = PlanText(text);

  const url = `${envs.app_url}/blogs/${id}`;

  const tags = title
    .split(/[,\s]+/)
    .filter((word: string) => word.length > 2)
    .map((word: string) => word.toLowerCase());

  return {
    title,
    keywords: tags.join(", "),
    alternates: {
      canonical: url,
    },
    description,
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, width: 800, height: 600, alt: title }],
      type: "website",
      siteName: "MY TSV",
    },
    other: {
      facebook: ["website", url, title, description, image],
      linkedin: [url, title, description, image],
    },
  };
}

export default async function Blog({ params }: IdParams) {
  const { id } = await params;
  const blogItem = await fetchBlog(id);

  const {
    title,
    description: text,
    image,
    created_at,
    updated_at,
  } = blogItem || {};
  const description = PlanText(text);
  const logoImg = `${envs.app_url}/mytsv2.png`;
  const app_url = `${envs.app_url}/blogs/${id}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Mytsv",
    headline: title,
    description: description,
    url: app_url,
    image: image,
    datePublished: new Date(created_at).toISOString(),
    dateModified: new Date(updated_at).toISOString(),
    publisher: {
      "@type": "Organization",
      name: "MY TSV",
      logo: {
        "@type": "ImageObject",
        url: logoImg,
      },
    },
    mainEntityOfPage: app_url,
  };

  return (
    <>
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SingleBlog id={id} />
    </>
  );
}

// const description = text
//   ?.replace(/<[^>]+>/g, "")
//   ?.replace(/\s+/g, " ")
//   ?.trim();
