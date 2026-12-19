import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

export async function getProjects() {
  return sanityClient.fetch(`
    *[_type == "project" && status == "published"] | order(order asc, _createdAt desc) {
      _id,
      slug,
      title,
      description,
      shortDesc,
      thumbnail,
      coverImage,
      gallery,
      demoUrl,
      repoUrl,
      caseStudy,
      featured,
      startDate,
      endDate,
      tags[]->{
        _id,
        name,
        slug,
        color,
        category
      },
      technologies[]->{
        _id,
        name,
        slug,
        category,
        icon,
        color
      },
      metrics[]
    }
  `);
}

export async function getProject(slug: string) {
  return sanityClient.fetch(`
    *[_type == "project" && slug.current == $slug && status == "published"][0] {
      _id,
      slug,
      title,
      description,
      shortDesc,
      thumbnail,
      coverImage,
      gallery,
      demoUrl,
      repoUrl,
      caseStudy,
      featured,
      startDate,
      endDate,
      tags[]->{
        _id,
        name,
        slug,
        color,
        category
      },
      technologies[]->{
        _id,
        name,
        slug,
        category,
        icon,
        color
      },
      metrics[]
    }
  `, { slug });
}

export async function getPosts() {
  return sanityClient.fetch(`
    *[_type == "post" && status == "published"] | order(publishedAt desc) {
      _id,
      slug,
      title,
      excerpt,
      content,
      coverImage,
      publishedAt,
      tags[]->{
        _id,
        name,
        slug,
        color
      },
      series->{
        _id,
        slug,
        title
      }
    }
  `);
}

export async function getPost(slug: string) {
  return sanityClient.fetch(`
    *[_type == "post" && slug.current == $slug && status == "published"][0] {
      _id,
      slug,
      title,
      excerpt,
      content,
      coverImage,
      publishedAt,
      tags[]->{
        _id,
        name,
        slug,
        color
      },
      series->{
        _id,
        slug,
        title
      }
    }
  `, { slug });
}

export async function getSiteConfig() {
  return sanityClient.fetch(`
    *[_type == "siteConfig"][0] {
      siteName,
      siteTitle,
      siteDescription,
      siteUrl,
      authorName,
      authorBio,
      authorAvatar,
      socialLinks,
      navigation,
      footerLinks,
      themeSettings
    }
  `);
}

export async function getTechnologies() {
  return sanityClient.fetch(`
    *[_type == "technology"] | order(category asc, name asc) {
      _id,
      name,
      slug,
      category,
      icon,
      color,
      website,
      description
    }
  `);
}