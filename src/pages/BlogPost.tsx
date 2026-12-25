import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, Share2, Bookmark, Twitter, Linkedin, Facebook, FileText, Sparkles, Shield, Zap } from "lucide-react";
import AdSlot from "@/components/ads/AdSlot";
import AffiliateBanner from "@/components/ads/AffiliateBanner";
import { Fragment } from "react";
import longformPart1 from "@/data/blogLongform.part1.json";
import longformPart2 from "@/data/blogLongform.part2.json";
import longformPart3 from "@/data/blogLongform.part3.json";
import longformPart4 from "@/data/blogLongform.part4.json";
import { EXTRA_BLOG_BY_SLUG, isLinkableRoute, toolLabel } from "@/lib/blogExtra";
import { blogPostsData } from "@/data/blogPosts";

const LONGFORM: Record<string, string[]> = {
  ...(longformPart1 as unknown as Record<string, string[]>),
  ...(longformPart2 as unknown as Record<string, string[]>),
  ...(longformPart3 as unknown as Record<string, string[]>),
  ...(longformPart4 as unknown as Record<string, string[]>),
};




const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const extra = slug ? EXTRA_BLOG_BY_SLUG[slug] : undefined;
  const base = slug ? (blogPostsData[slug] ?? extra ?? null) : null;
  // Long-form article bodies live in separate data files so each post ships
  // substantial, original content instead of a short summary.
  const longform = slug ? LONGFORM[slug] : undefined;
  const post = base
    ? longform && longform.length > base.content.length
      ? {
          ...base,
          content: longform,
          readTime: `${Math.max(
            1,
            Math.round(longform.join(" ").split(/\s+/).length / 220),
          )} min read`,
        }
      : base
    : null;


  if (!post) {
    return (
      <>
        <Helmet>
          <title>Post Not Found - Document Editor Blog</title>
        </Helmet>
        <div className="min-h-screen flex flex-col bg-background">
          <Header />
          <main className="flex-1 pt-24 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
              <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
              <Button asChild>
                <Link to="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Link>
              </Button>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Tutorial": return FileText;
      case "Feature Guide": return Sparkles;
      case "Security": return Shield;
      case "Productivity": return Zap;
      default: return Sparkles;
    }
  };

  const CategoryIcon = getCategoryIcon(post.category);

  // Renders inline **bold** segments inside a paragraph or list item.
  // Renders inline **bold** segments and [label](/internal-route) links.
  const renderInline = (text: string) =>
    text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const link = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
      if (link) {
        return isLinkableRoute(link[2]) ? (
          <Link key={i} to={link[2]} className="font-medium text-primary underline underline-offset-4 hover:no-underline">
            {link[1]}
          </Link>
        ) : (
          link[1]
        );
      }
      return part;
    });

  const renderContent = (content: string[]) => {
    return content.map((paragraph, index) => {
      if (paragraph.startsWith("## ")) {
        return (
          <h2 key={index} className="text-2xl font-bold mt-8 mb-4">
            {paragraph.replace("## ", "")}
          </h2>
        );
      }
      if (paragraph.startsWith("### ")) {
        return (
          <h3 key={index} className="text-xl font-bold mt-6 mb-3">
            {paragraph.replace("### ", "")}
          </h3>
        );
      }
      if (/^\*\*[^*]+\*\*$/.test(paragraph.trim())) {
        return (
          <p key={index} className="font-semibold mt-4 mb-2">
            {paragraph.replace(/\*\*/g, "")}
          </p>
        );
      }
      const step = paragraph.match(/^(\d+)\. (.*)$/);
      if (step) {
        return (
          <div key={index} className="flex gap-3 mb-3 text-muted-foreground">
            <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {step[1]}
            </span>
            <p className="leading-relaxed">{renderInline(step[2])}</p>
          </div>
        );
      }
      if (paragraph.startsWith("- ")) {
        return (
          <li key={index} className="ml-6 mb-2 text-muted-foreground">
            {renderInline(paragraph.replace("- ", ""))}
          </li>
        );
      }
      return (
        <p key={index} className="text-muted-foreground leading-relaxed mb-4">
          {renderInline(paragraph)}
        </p>
      );
    });
  };


  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    ...(post.image ? { "image": post.image } : {}),
    "author": { "@type": "Person", "name": post.author },
    "publisher": {
      "@type": "Organization",
      "name": "Docunova AI",
      "url": "https://docunova.online"
    },
    "datePublished": extra?.isoDate ?? post.date,
    ...(extra ? { "inLanguage": extra.category === "Hindi" ? "hi-Latn" : "en" } : {}),
    "mainEntityOfPage": `https://docunova.online/blog/${slug}`
  };

  const relatedLinks = (post.relatedPosts ?? [])
    .map((s) => {
      const p = blogPostsData[s] ?? EXTRA_BLOG_BY_SLUG[s];
      return p ? { slug: s, title: p.title } : null;
    })
    .filter((r): r is { slug: string; title: string } => r !== null);

  const shareUrl = `https://docunova.online/blog/${slug}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(post.title);

  return (
    <>
      <Helmet>
        <title>{`${post.title.slice(0, 44)}${post.title.length > 44 ? "…" : ""} · Docunova AI`}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://docunova.online/blog/${slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        {post.image && <meta property="og:image" content={post.image} />}
        <meta property="og:url" content={shareUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        {post.image && <meta name="twitter:image" content={post.image} />}
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 pt-24">
          {/* Hero Section */}
          <section className="py-8">
            <div className="container max-w-4xl mx-auto px-4">
              <Link
                to="/blog"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>

              <Badge variant="secondary" className="mb-4">
                <CategoryIcon className="w-3 h-3 mr-1" />
                {post.category}
              </Badge>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                {post.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">AV</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{post.author}</p>
                    <p className="text-xs">{post.authorRole}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>

              {/* Share buttons */}
              <div className="flex items-center gap-4 pb-8 border-b border-border">
                <span className="text-sm text-muted-foreground">Share:</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-9 w-9" asChild>
                    <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer">
                      <Twitter className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9" asChild>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9" asChild>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                      <Facebook className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9" asChild>
                    <a href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer">
                      <Share2 className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Image */}
          {post.image && (
            <section className="pb-8">
              <div className="container max-w-4xl mx-auto px-4">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>
          )}

          {/* Top in-content ad */}
          <div className="container max-w-4xl mx-auto px-4 pt-4">
            <AdSlot adSlot="9012345678" adFormat="horizontal" className="py-4" style={{ minHeight: 90 }} />
          </div>

          {/* Article Content */}
          <article className="py-8">
            <div className="container max-w-4xl mx-auto px-4">
              <div className="prose prose-lg max-w-none">
                {(() => {
                  const rendered = renderContent(post.content);
                  const mid = Math.floor(rendered.length / 2);
                  return (
                    <>
                      {rendered.slice(0, mid)}
                      <div className="my-8 not-prose">
                        <AdSlot adSlot="0123456789" adFormat="auto" className="py-4" style={{ minHeight: 250 }} />
                      </div>
                      {rendered.slice(mid)}
                    </>
                  );
                })()}
              </div>
            </div>
          </article>

          {extra && (
            <section className="pb-8">
              <div className="container max-w-4xl mx-auto px-4 grid gap-6 md:grid-cols-2">
                <Card className="bg-card/50 border-border/50">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold mb-3">Tools used in this guide</h2>
                    <ul className="space-y-2">
                      {extra.tools.map((route) => (
                        <li key={route}>
                          <Link to={route} className="text-primary font-medium hover:underline">
                            {toolLabel(route)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                {relatedLinks.length > 0 && (
                  <Card className="bg-card/50 border-border/50">
                    <CardContent className="p-6">
                      <h2 className="text-lg font-semibold mb-3">Related articles</h2>
                      <ul className="space-y-2">
                        {relatedLinks.map((r) => (
                          <li key={r.slug}>
                            <Link to={`/blog/${r.slug}`} className="text-primary hover:underline">
                              {r.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            </section>
          )}

          {/* Sponsored after content */}
          <div className="container max-w-4xl mx-auto px-4">
            <AffiliateBanner variant="compact" className="py-4" />
          </div>

          {/* Author Card */}
          <section className="py-8">
            <div className="container max-w-4xl mx-auto px-4">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-primary">AV</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{post.author}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{post.authorRole}</p>
                      <p className="text-sm text-muted-foreground">
                        Passionate about making document management simple and accessible for everyone. 
                        Building the future of PDF tools with AI-powered solutions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 bg-muted/30">
            <div className="container max-w-2xl mx-auto px-4 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to try our PDF tools?</h2>
              <p className="text-muted-foreground mb-6">
                Experience the power of AI-driven document processing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/">Get Started Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/blog">Read More Articles</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogPost;