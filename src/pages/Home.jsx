import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Hero from "../component/Hero";
import NewsCard from "../component/NewsCard";
import Loadin from "../component/Loadin";

import { getNews } from "../services/newAPI";

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getNews();

        console.log("API DATA:", data);

        const allArticles = Object.entries(data).flatMap(
          ([category, news]) =>
            news.map((article) => ({
              ...article,
              category,
            }))
        );

        console.log("FIRST ARTICLE:", allArticles[0]);

        setArticles(allArticles);
      } catch (error) {
        console.error(error);
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(articles.map((article) => article.category)),
    ];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    let result = articles;

    // Category filter
    if (activeCategory !== "All") {
      result = result.filter(
        (article) => article.category === activeCategory
      );
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();

      result = result.filter((article) => {
        return (
          article.title?.toLowerCase().includes(query) ||
          article.source?.toLowerCase().includes(query)
        );
      });
    }

    return result;
  }, [articles, activeCategory, searchQuery]);

  if (loading) {
    return <Loadin />;
  }

  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-lg font-semibold text-red-500">
          {error}
        </p>
      </div>
    );
  }

  return (
    <>
      <Hero />

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-6 pt-12"
      >
        <div className="mb-6">
          <p className="font-semibold text-blue-600">
            Explore
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Categories
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section
        id="latest"
        className="mx-auto max-w-7xl px-6 py-12"
      >
        <div className="mb-8">
          <p className="font-semibold text-blue-600">
            {searchQuery
              ? `Search results for "${searchQuery}"`
              : activeCategory === "All"
              ? "Stay informed"
              : activeCategory}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Latest News
          </h2>

          <p className="mt-2 text-gray-500">
            {filteredArticles.length} articles found
          </p>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl bg-gray-100 py-16 text-center">
            <h3 className="text-xl font-bold text-gray-900">
              No articles found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <NewsCard
                key={article.link || index}
                article={article}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;