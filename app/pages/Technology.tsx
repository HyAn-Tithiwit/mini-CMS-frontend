import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const featuredTech = {
  id: 1,
  title: "The Future of Artificial Intelligence: How Machine Learning is Reshaping Our World",
  summary: "As AI continues to advance at an unprecedented pace, experts discuss the implications for society, economy, and human creativity in the coming decade.",
  author: "Sarah Chen",
  date: "March 18, 2026",
  readTime: "8 min read",
};

const techArticles = [
  {
    id: 2,
    title: "New Quantum Computing Breakthrough Announced by Leading Research Team",
    summary: "Scientists have developed a more stable quantum processor that could revolutionize computing power and encryption methods.",
    author: "Dr. Emily Rodriguez",
    date: "March 17, 2026",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "Electric Vehicle Sales Surge to New Record in First Quarter",
    summary: "The automotive industry sees unprecedented growth in EV adoption as charging infrastructure expands globally.",
    author: "Alex Thompson",
    date: "March 17, 2026",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "5G Network Expansion Reaches Rural Communities",
    summary: "Major telecommunications companies invest billions to bring high-speed internet to underserved areas.",
    author: "Marcus Liu",
    date: "March 16, 2026",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Virtual Reality Technology Transforms Medical Training",
    summary: "Medical schools adopt VR simulations to provide hands-on experience without risk to patients.",
    author: "Dr. Sophia Anderson",
    date: "March 16, 2026",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Blockchain Innovation Promises Greater Supply Chain Transparency",
    summary: "New decentralized platform enables real-time tracking of goods from manufacturer to consumer.",
    author: "David Park",
    date: "March 15, 2026",
    readTime: "5 min read",
  },
  {
    id: 7,
    title: "Robotics Startup Unveils Advanced Humanoid Assistant",
    summary: "New generation of robots demonstrates unprecedented natural language understanding and dexterity.",
    author: "Jennifer Wu",
    date: "March 15, 2026",
    readTime: "6 min read",
  },
  {
    id: 8,
    title: "Cybersecurity Experts Warn of Emerging Threats in IoT Devices",
    summary: "As smart home technology proliferates, security researchers identify new vulnerabilities requiring immediate attention.",
    author: "Robert Mitchell",
    date: "March 14, 2026",
    readTime: "8 min read",
  },
  {
    id: 9,
    title: "Renewable Energy Storage Solution Shows Promise",
    summary: "Innovative battery technology could solve the intermittency problem of solar and wind power.",
    author: "Laura Green",
    date: "March 14, 2026",
    readTime: "5 min read",
  },
  {
    id: 10,
    title: "Social Media Platforms Roll Out New Privacy Features",
    summary: "Major tech companies respond to regulatory pressure with enhanced user data controls and transparency tools.",
    author: "Nathan Chen",
    date: "March 13, 2026",
    readTime: "4 min read",
  },
];

export function Technology() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 py-8">
      {/* Page Header */}
      <div className="mb-8 pb-6 border-b border-border">
        <h1 className="text-5xl mb-3">Technology</h1>
        <p className="text-lg text-muted-foreground">
          Latest news and insights on innovation, science, and the digital world
        </p>
      </div>

      {/* Featured Technology Article */}
      <section className="mb-12 pb-12 border-b border-border">
        <Link to={`/article/${featuredTech.id}`} className="group">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-gray-200 rounded overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop"
                alt={featuredTech.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-sm uppercase tracking-wider text-blue-600 mb-3 block">
                Featured
              </span>
              <h2 className="text-4xl mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                {featuredTech.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                {featuredTech.summary}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>By {featuredTech.author}</span>
                <span>•</span>
                <time>{featuredTech.date}</time>
                <span>•</span>
                <span>{featuredTech.readTime}</span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Technology Articles Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techArticles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="group"
            >
              <article className="h-full flex flex-col">
                <div className="mb-4 aspect-[16/10] bg-gray-200 rounded overflow-hidden">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&seed=${article.id}`}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
                  {article.summary}
                </p>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{article.author}</span>
                  <span>•</span>
                  <time>{article.date}</time>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Load More Button */}
      <div className="mt-12 text-center">
        <button className="px-8 py-3 border border-border rounded hover:bg-gray-50 transition-colors">
          Load More Articles
        </button>
      </div>
    </main>
  );
}
