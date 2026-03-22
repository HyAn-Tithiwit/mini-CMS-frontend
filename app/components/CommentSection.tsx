import { MessageCircle } from 'lucide-react';

export function CommentSection() {
  const comments = [
    {
      id: 1,
      author: 'Michael Roberts',
      date: 'March 18, 2026',
      content:
        'Excellent article! The ethical considerations around AI are often overlooked in mainstream discussions. We need more coverage like this.',
      likes: 24,
    },
    {
      id: 2,
      author: 'Emma Thompson',
      date: 'March 18, 2026',
      content:
        'The comparison to the Industrial Revolution is apt. We must learn from history and ensure this transformation benefits all of society.',
      likes: 18,
    },
    {
      id: 3,
      author: 'David Chen',
      date: 'March 18, 2026',
      content:
        'As someone working in the AI field, I appreciate the balanced perspective. There\'s tremendous potential here, but we must proceed thoughtfully.',
      likes: 31,
    },
  ];

  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-6 h-6" />
        <h2 className="text-2xl" style={{ fontFamily: 'Georgia, serif' }}>
          Comments ({comments.length})
        </h2>
      </div>

      {/* Comment Input */}
      <div className="mb-8">
        <textarea
          placeholder="Join the discussion..."
          className="w-full p-4 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          rows={4}
        />
        <div className="flex justify-end mt-3">
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
            Post Comment
          </button>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="pb-6 border-b border-border last:border-0">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <span className="text-sm">{comment.author.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium">{comment.author}</span>
                  <span className="text-sm text-muted-foreground">·</span>
                  <span className="text-sm text-muted-foreground">{comment.date}</span>
                </div>
                <p className="mb-3 leading-relaxed">{comment.content}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <button className="hover:text-foreground transition-colors">Reply</button>
                  <button className="hover:text-foreground transition-colors">
                    {comment.likes} likes
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
