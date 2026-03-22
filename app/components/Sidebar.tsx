import { Link } from "react-router";
import { TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Sidebar() {
  const trendingNews = [
    {
      id: 1,
      title: 'Global Climate Summit Reaches Historic Agreement on Emissions',
      category: 'World',
      image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Tech Giants Announce Major Investment in Renewable Energy',
      category: 'Business',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'New Study Reveals Breakthrough in Cancer Treatment',
      category: 'Health',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&auto=format&fit=crop',
    },
    {
      id: 4,
      title: 'Markets Rally as Economic Indicators Show Strong Growth',
      category: 'Business',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&auto=format&fit=crop',
    },
  ];

  const relatedArticles = [
    'How AI Is Transforming Healthcare Diagnostics',
    'The Ethics of Algorithmic Decision-Making',
    'Understanding Machine Learning: A Beginner\'s Guide',
    'The Future of Work in an AI-Driven Economy',
  ];

  return (
    <aside className="space-y-8">
      {/* Trending News */}
      <div>
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
          <TrendingUp className="w-5 h-5" />
          <h3 className="text-lg" style={{ fontFamily: 'Georgia, serif' }}>
            Trending News
          </h3>
        </div>
        <div className="space-y-4">
          {trendingNews.map((news) => (
            <Link
              key={news.id}
              to={`/article/${news.id}`}
              className="flex gap-3 group hover:opacity-80 transition-opacity"
            >
              <ImageWithFallback
                src={news.image}
                alt={news.title}
                className="w-20 h-20 object-cover rounded flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                  {news.category}
                </div>
                <h4 className="text-sm leading-tight line-clamp-3">{news.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Advertisement Placeholder */}
      <div className="bg-muted rounded-lg p-8 text-center">
        <div className="text-muted-foreground text-sm">Advertisement</div>
        <div className="mt-4 h-64 flex items-center justify-center border-2 border-dashed border-border rounded">
          <span className="text-muted-foreground">300 x 250</span>
        </div>
      </div>

      {/* Related Articles */}
      <div>
        <h3 className="text-lg mb-4 pb-3 border-b border-border" style={{ fontFamily: 'Georgia, serif' }}>
          Related Articles
        </h3>
        <ul className="space-y-3">
          {relatedArticles.map((article, index) => (
            <li key={index}>
              <a href="#" className="text-sm hover:opacity-70 transition-opacity leading-relaxed block">
                {article}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
