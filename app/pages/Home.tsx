import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const featuredArticle = {
  id: 1,
  title: "The Future of Artificial Intelligence: How Machine Learning is Reshaping Our World",
  summary: "As AI continues to advance at an unprecedented pace, experts discuss the implications for society, economy, and human creativity in the coming decade.",
  category: "Technology",
  author: "Sarah Chen",
  date: "March 18, 2026",
  readTime: "8 min read",
};

const topStories = [
  {
    id: 2,
    title: "Global Climate Summit Reaches Historic Agreement",
    category: "World",
    author: "James Wilson",
    date: "March 17, 2026",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "New Quantum Computing Breakthrough Announced",
    category: "Technology",
    author: "Dr. Emily Rodriguez",
    date: "March 17, 2026",
    readTime: "5 min read",
  },
  {
    id: 4,
    title: "Economic Recovery Shows Strong Momentum",
    category: "Business",
    author: "Michael Chang",
    date: "March 16, 2026",
    readTime: "7 min read",
  },
];

const latestNews = [
  {
    id: 5,
    title: "Advances in Gene Therapy Show Promise for Rare Diseases",
    category: "Science",
    author: "Dr. Rachel Kim",
    date: "March 18, 2026",
    readTime: "6 min read",
  },
  {
    id: 6,
    title: "The Rise of Remote Work: Five Years Later",
    category: "Business",
    author: "Tom Anderson",
    date: "March 18, 2026",
    readTime: "4 min read",
  },
  {
    id: 7,
    title: "Major Archaeological Discovery in Mediterranean",
    category: "Culture",
    author: "Isabella Martinez",
    date: "March 17, 2026",
    readTime: "5 min read",
  },
  {
    id: 8,
    title: "Electric Vehicle Sales Surge to New Record",
    category: "Technology",
    author: "Alex Thompson",
    date: "March 17, 2026",
    readTime: "4 min read",
  },
  {
    id: 9,
    title: "Mental Health Awareness Campaign Launches Globally",
    category: "Health",
    author: "Dr. Maya Patel",
    date: "March 16, 2026",
    readTime: "6 min read",
  },
  {
    id: 10,
    title: "Space Tourism Takes Off with New Private Mission",
    category: "Science",
    author: "Chris Roberts",
    date: "March 16, 2026",
    readTime: "5 min read",
  },
];

export function Home() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 py-8">
      {/* Featured Article */}
      <section className="mb-12 pb-12 border-b border-border">
        <Link to={`/article/${featuredArticle.id}`} className="group">
          <div className="mb-6 aspect-[2/1] bg-gray-200 rounded overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop"
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="max-w-3xl">
            <span className="text-sm uppercase tracking-wider text-blue-600 mb-2 block">
              {featuredArticle.category}
            </span>
            <h1 className="text-5xl mb-4 group-hover:text-blue-600 transition-colors">
              {featuredArticle.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
              {featuredArticle.summary}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>By {featuredArticle.author}</span>
              <span>•</span>
              <time>{featuredArticle.date}</time>
              <span>•</span>
              <span>{featuredArticle.readTime}</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Top Stories */}
      <section className="mb-12 pb-12 border-b border-border">
        <h2 className="text-2xl mb-6">Top Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topStories.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="group"
            >
              <div className="mb-4 aspect-[16/10] bg-gray-200 rounded overflow-hidden">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop&seed=${article.id}`}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-blue-600 mb-2 block">
                {article.category}
              </span>
              <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                {article.title}
              </h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>{article.author}</span>
                <span>•</span>
                <time>{article.date}</time>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section>
        <h2 className="text-2xl mb-6">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestNews.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="group flex gap-4 pb-6 border-b border-border"
            >
              <div className="w-32 h-32 flex-shrink-0 bg-gray-200 rounded overflow-hidden">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&h=200&fit=crop&seed=${article.id}`}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1">
                <span className="text-xs uppercase tracking-wider text-blue-600 mb-2 block">
                  {article.category}
                </span>
                <h3 className="text-lg mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                  {article.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{article.author}</span>
                  <span>•</span>
                  <time>{article.date}</time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
