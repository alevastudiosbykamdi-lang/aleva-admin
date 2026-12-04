import { publicApiGet } from "../requests/public";
import { useQuery } from "@tanstack/react-query";


export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  status: "published" | "draft";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export const getBlogPosts = () => {
  return publicApiGet<BlogPost[]>("/api/blog");
};

export const getBlogPost = (slug: string) => {
  return publicApiGet<BlogPost>(`/api/blog/${slug}`);
};



export const useBlogPosts = () => {
  return useQuery({
    queryKey: ["blog"],
    queryFn: getBlogPosts,
  });
};

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ["blog", slug],
    queryFn: () => getBlogPost(slug),
    enabled: !!slug,
  });
};
