"use client";

import { useEffect, useState } from "react";
import type { NewsStory } from "@/lib/news-helpers";

const emptyStories: readonly NewsStory[] = [];

export function usePublishedNews(): readonly NewsStory[] {
  const [stories, setStories] = useState<readonly NewsStory[]>(emptyStories);

  useEffect(() => {
    let active = true;
    fetch("/api/public/news/", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { stories: [] }))
      .then((body: { stories?: NewsStory[] }) => {
        if (active) setStories(body.stories ?? []);
      })
      .catch(() => {
        if (active) setStories(emptyStories);
      });
    return () => {
      active = false;
    };
  }, []);

  return stories;
}
