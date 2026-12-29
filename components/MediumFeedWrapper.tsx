"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { track } from "@/lib/analytics";

type FeedItem = {
  title: string;
  link: string;
  pubDate?: string;
  snippet?: string;
};

export function MediumFeedWrapper() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await fetch("/api/medium-feed");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setItems(data.items || []);
      } catch (error) {
        console.error("Failed to fetch Medium RSS feed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  if (loading) return <p>Loading articles…</p>;
  return (
    <>
      {items.map((item) => (
        <article key={item.link}>
          <a
            href={item.link}
            onClick={() =>
              track("blog_article_clicked", {
                article_title: item.title,
                article_url: item.link,
              })
            }
          >
            {item.title}
            <ExternalLink size={14} />
          </a>
          <small>{item.pubDate}</small>
          <p>{item.snippet}</p>
        </article>
      ))}
      <a href="https://medium.com/@abraham.m.moncherry">
        Read on Medium <ExternalLink size={14} />
      </a>
    </>
  );
}
