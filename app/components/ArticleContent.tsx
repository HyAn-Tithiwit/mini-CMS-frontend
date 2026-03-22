import { ImageWithFallback } from './figma/ImageWithFallback';

export function ArticleContent() {
  return (
    <article>
      {/* Headline */}
      <h1
        className="mb-6"
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: '48px',
          lineHeight: '1.1',
          letterSpacing: '-0.02em',
        }}
      >
        The Future of Artificial Intelligence: How Machine Learning Is Reshaping Our World
      </h1>

      {/* Meta Information */}
      <div className="flex items-center gap-4 pb-6 mb-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm">JD</span>
          </div>
          <div>
            <div className="font-medium">Jessica Davis</div>
            <div className="text-sm text-muted-foreground">March 18, 2026</div>
          </div>
        </div>
      </div>

      {/* Introduction Summary */}
      <p className="mb-8 text-lg leading-relaxed" style={{ fontWeight: 600 }}>
        As artificial intelligence continues to advance at an unprecedented pace, industry leaders and
        researchers are grappling with both the extraordinary potential and the profound challenges
        that these technologies present for society.
      </p>

      {/* Featured Image */}
      <figure className="mb-8">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop"
          alt="AI Technology Visualization"
          className="w-full h-auto rounded-sm"
        />
        <figcaption className="mt-3 text-sm text-muted-foreground">
          Advanced neural networks are transforming how we interact with technology. Photo: Unsplash
        </figcaption>
      </figure>

      {/* Article Body */}
      <div className="prose max-w-none">
        <p className="mb-6 leading-relaxed">
          The landscape of artificial intelligence has transformed dramatically over the past decade.
          What once seemed like science fiction has become an integral part of our daily lives, from
          the smartphones in our pockets to the autonomous vehicles navigating our streets.
        </p>

        <p className="mb-6 leading-relaxed">
          According to recent research from leading technology institutes, AI systems are now capable
          of performing tasks that were considered impossible just five years ago. Machine learning
          models can diagnose diseases with accuracy rivaling experienced physicians, compose music
          that resonates with human emotion, and even engage in creative problem-solving that
          challenges our understanding of machine capabilities.
        </p>

        <p className="mb-6 leading-relaxed">
          "We're at an inflection point," says Dr. Sarah Chen, director of the AI Research Lab at
          Stanford University. "The question is no longer whether AI will transform society, but how
          we can ensure that transformation benefits everyone."
        </p>

        <figure className="my-8">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=1200&auto=format&fit=crop"
            alt="Data Center Technology"
            className="w-full h-auto rounded-sm"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Modern data centers power the computational infrastructure behind AI systems. Photo: Unsplash
          </figcaption>
        </figure>

        <p className="mb-6 leading-relaxed">
          The ethical implications of AI development have become a central focus for policymakers and
          technologists alike. Issues of bias in algorithmic decision-making, privacy concerns, and
          the potential displacement of workers have sparked intense debate across industries.
        </p>

        <p className="mb-6 leading-relaxed">
          Major technology companies have responded by establishing ethics boards and investing
          billions in responsible AI development. Yet critics argue that self-regulation is
          insufficient, calling for comprehensive government oversight and international cooperation.
        </p>

        <p className="mb-6 leading-relaxed">
          Despite these challenges, the potential benefits of AI are undeniable. In healthcare, AI
          systems are accelerating drug discovery and enabling personalized treatment plans. In
          climate science, machine learning models are improving our ability to predict and respond
          to environmental changes. In education, adaptive learning platforms are helping students
          learn at their own pace.
        </p>

        <p className="mb-6 leading-relaxed">
          As we look to the future, one thing is clear: the decisions we make today about AI
          development and deployment will shape the world for generations to come. The challenge lies
          in harnessing this transformative technology while safeguarding the values and principles
          that define our humanity.
        </p>
      </div>
    </article>
  );
}
