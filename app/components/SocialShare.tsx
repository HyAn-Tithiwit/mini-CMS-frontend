import { Facebook, Twitter, Linkedin, Link2, Bookmark } from 'lucide-react';

export function SocialShare() {
  return (
    <div className="py-8 border-y border-border my-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">Share this article:</span>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <Facebook className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <Linkedin className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <Link2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-accent rounded-lg transition-colors">
          <Bookmark className="w-5 h-5" />
          <span className="text-sm">Save</span>
        </button>
      </div>
    </div>
  );
}
