import { Breadcrumb } from '../components/Breadcrumb';
import { ArticleContent } from '../components/ArticleContent';
import { SocialShare } from '../components/SocialShare';
import { CommentSection } from '../components/CommentSection';
import { Sidebar } from '../components/Sidebar';

export function ArticleDetail() {
  return (
    <main className="max-w-[1400px] mx-auto px-6">
      <Breadcrumb />

      <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-12 pb-16">
        {/* Main Content Column */}
        <div>
          <ArticleContent />
          <SocialShare />
          <CommentSection />
        </div>

        {/* Sidebar Column */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Sidebar />
        </div>
      </div>
    </main>
  );
}
