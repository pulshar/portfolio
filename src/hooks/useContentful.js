import { createClient } from "contentful";
import { useCallback } from "react";

const useContentful = () => {
  const client = createClient({
    space: import.meta.env.VITE_SPACE_ID,
    accessToken: import.meta.env.VITE_ACCESS_TOKEN_PROD,
  });

  const getJobs = useCallback(async (lang = "en") => {
    try {
      const entries = await client.getEntries({
        content_type: "job",
        select: "fields",
        locale: lang,
      });

      const sanitizedEntries = entries.items.map((item) => {
        return {
          ...item.fields,
        };
      });

      return sanitizedEntries;
    } catch (error) {
      return "Error fetching experience";
    }
  }, []);

  const getPlaygroundExercises = useCallback(async (lang = "en") => {
    try {
      const entries = await client.getEntries({
        content_type: "exercise",
        select: "fields",
        locale: lang,
        order: "fields.title",
      });

      const sanitizedEntries = entries.items.map((item) => {
        return {
          ...item.fields,
        };
      });

      return sanitizedEntries;
    } catch (error) {
      return "Error fetching exercises";
    }
  }, []);

  const getExerciseById = useCallback(async (lang = "en", id) => {
    try {
      const entry = await client.getEntries({
        content_type: "exercise",
        locale: lang,
        limit: 1,
        "fields.id": id,
      });
      return entry.items[0].fields;
    } catch (error) {
      return "Error fetching exercise";
    }
  }, []);

  const getNavigation = useCallback(async (lang = "en") => {
    try {
      const entries = await client.getEntries({
        content_type: "navigation",
        select: "fields",
        locale: lang,
        order: "fields.id",
      });

      const sanitizedEntries = entries.items.map((item) => {
        return {
          ...item.fields,
        };
      });

      return sanitizedEntries;
    } catch (error) {
      return "Error fetching navigation";
    }
  }, []);

  return {
    getJobs,
    getPlaygroundExercises,
    getNavigation,
    getExerciseById,
  };
};

export default useContentful;
