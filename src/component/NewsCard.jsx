import { Link } from "react-router-dom";

function NewsCard({ article }) {
  return (
    <Link
      to="/article/details"
      state={{ article }}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="h-52 overflow-hidden bg-gray-100">
        <img
          src={article.og}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/800x500?text=No+Image";
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <img
            src={article.source_icon}
            alt=""
            className="h-5 w-5 rounded-full"
          />

          <span className="text-sm font-semibold text-blue-600">
            {article.source}
          </span>
        </div>

        <h3 className="line-clamp-3 text-xl font-bold leading-snug text-gray-900">
          {article.title}
        </h3>

        <p className="mt-5 font-semibold text-gray-900 transition group-hover:text-blue-600">
          Read article →
        </p>
      </div>
    </Link>
  );
}

export default NewsCard;