import { Link, useLocation } from "react-router-dom";

function ArticleDetails() {
  const location = useLocation();

  const article = location.state?.article;

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Article not found
        </h1>

        <p className="mt-3 text-gray-500">
          This article is no longer available.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">

      {/* Back */}
      <Link
        to="/"
        className="mb-8 inline-block font-semibold text-blue-600 hover:text-blue-800"
      >
        ← Back to Home
      </Link>

      {/* Source */}
      <div className="mb-5 flex items-center gap-3">
        <img
          src={article.source_icon}
          alt=""
          className="h-8 w-8 rounded-full"
        />

        <span className="font-semibold text-blue-600">
          {article.source}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
        {article.title}
      </h1>

      {/* Image */}
      <div className="mt-8 overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={article.og}
          alt={article.title}
          className="max-h-[550px] w-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/1200x700?text=No+Image";
          }}
        />
      </div>

      {/* Read Original */}
      <div className="mt-8">
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Read Full Article →
        </a>
      </div>

    </main>
  );
}

export default ArticleDetails;