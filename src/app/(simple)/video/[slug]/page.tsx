import VideoDetails from "@/components/view/video-details";
import { PlanText } from "@/lib";
import { SlugParams } from "@/types";
import Script from "next/script";

const fetchSingleVideo = async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/videos/${id}`, {
    cache: "no-cache",
  });
  const data = await res.json();
  return data?.data || {};
};

export async function generateMetadata({ params }: SlugParams): Promise<any> {
  const { slug } = await params;
  const responseData = await fetchSingleVideo(slug);
  const {
    title,
    description: content,
    thumbnail: image,
    video,
    type,
    link,
    tags,
  } = responseData || {};
  const description = PlanText(content);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  const url = `${baseUrl}/video/${slug}`;

  const videolink = type === "link" ? link : video;

  return {
    title,
    keywords: tags,
    alternates: {
      canonical: url,
    },
    description,
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, width: 800, height: 600, alt: title }],
      videos: videolink
        ? [
            {
              url: videolink,
              width: 1920,
              height: 1080,
              type: "video/*",
            },
          ]
        : undefined,
      type: "website",
      siteName: "MY TSV",
    },
    other: {
      facebook: ["website", url, title, description, image],
      linkedin: [url, title, description, image],
    },
  };
}

export default async function VideoSingle({ params }: SlugParams) {
  const { slug } = await params;
  const responseData = await fetchSingleVideo(slug);

  const {
    title,
    description,
    thumbnail,
    created_at,
    city,
    states,
    link,
    video,
    type,
    user,
    views,
  } = responseData || {};

  const videoUrl = type === "link" ? link : video;

  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description: PlanText(description),
    thumbnailUrl: thumbnail,
    uploadDate: created_at,
    contentUrl: videoUrl,
    embedUrl: videoUrl,
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/WatchAction",
      userInteractionCount: views,
    },
    author: {
      "@type": "Person",
      name: user?.channel_name || user?.name,
    },
    locationCreated:
      city && states
        ? {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: city,
              addressRegion: states,
              addressCountry: "US",
            },
          }
        : undefined,
  };

  return (
    <>
      <Script
        id="video-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <VideoDetails slug={slug} />
    </>
  );
}
