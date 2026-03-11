import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';

interface BlogPost {
  id: number;
  title_fr: string;
  title_en: string;
  excerpt_fr: string;
  excerpt_en: string;
  content_fr: string;
  content_en: string;
  image_url: string;
  author: string;
  category: string;
  created_at: string;
}

export default function BlogPage() {
  const { t } = useI18n();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await client.entities.blog_posts.query({ limit: 20, sort: '-created_at' });
        setPosts(res.data?.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <article className="container mx-auto px-4 py-12 max-w-3xl">
          <button
            onClick={() => setSelectedPost(null)}
            className="text-blue-600 hover:underline mb-6 inline-block text-sm"
          >
            ← {t('Retour au blog', 'Back to blog')}
          </button>
          {selectedPost.image_url && (
            <img
              src={selectedPost.image_url}
              alt={t(selectedPost.title_fr, selectedPost.title_en)}
              className="w-full h-64 object-cover rounded-xl mb-6"
            />
          )}
          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            {selectedPost.author && (
              <span className="flex items-center gap-1"><User className="h-3 w-3" /> {selectedPost.author}</span>
            )}
            {selectedPost.created_at && (
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(selectedPost.created_at).toLocaleDateString()}</span>
            )}
            {selectedPost.category && <Badge variant="secondary">{selectedPost.category}</Badge>}
          </div>
          <h1 className="text-3xl font-bold mb-6">{t(selectedPost.title_fr, selectedPost.title_en)}</h1>
          <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
            {t(selectedPost.content_fr, selectedPost.content_en)}
          </div>
        </article>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Actualités, tutoriels et articles sur les technologies de l\'information.',
              'News, tutorials and articles about information technology.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse"><CardContent className="p-6 h-48" /></Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Card
                  key={post.id}
                  className="overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300"
                  onClick={() => setSelectedPost(post)}
                >
                  {post.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={post.image_url}
                        alt={t(post.title_fr, post.title_en)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      {post.category && <Badge variant="secondary" className="text-xs">{post.category}</Badge>}
                      {post.created_at && (
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.created_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-lg line-clamp-2">
                      {t(post.title_fr, post.title_en)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {t(post.excerpt_fr, post.excerpt_en)}
                    </p>
                    {post.author && (
                      <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
                        <User className="h-3 w-3" /> {post.author}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}