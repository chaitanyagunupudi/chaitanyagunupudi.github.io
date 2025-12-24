import { BookOpen, ShoppingCart, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const books = [
  {
    title: 'Deep Learning for Cybersecurity: A Practical Guide',
    publisher: 'O\'Reilly Media',
    year: '2024',
    description: 'Comprehensive guide to applying deep learning techniques for threat detection, malware analysis, and network security.',
    isbn: '978-1-XXXXXX-XX-X',
    coverColor: 'from-blue-600 to-indigo-600',
  },
  {
    title: 'Federated Learning: Algorithms and Applications',
    publisher: 'Springer',
    year: '2023',
    description: 'In-depth exploration of federated learning paradigms, optimization strategies, and real-world deployment scenarios.',
    isbn: '978-3-XXXXXX-XX-X',
    coverColor: 'from-emerald-600 to-teal-600',
  },
  {
    title: 'Explainable AI: From Theory to Practice',
    publisher: 'MIT Press',
    year: '2022',
    description: 'Essential techniques for building interpretable machine learning models and understanding neural network decisions.',
    isbn: '978-0-XXXXXX-XX-X',
    coverColor: 'from-orange-500 to-red-500',
  },
];

export const Books = () => {
  return (
    <section id="books" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Books</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Published textbooks and practical guides for researchers and practitioners
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {books.map((book, index) => (
            <div
              key={index}
              className="group"
            >
              {/* Book Cover */}
              <div className="relative mb-6 perspective-1000">
                <div className={`w-full aspect-[3/4] bg-gradient-to-br ${book.coverColor} rounded-lg shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-1 flex flex-col justify-between p-6`}>
                  <div>
                    <div className="w-8 h-1 bg-white/30 rounded-full mb-4" />
                    <h4 className="text-white font-display text-lg font-bold leading-tight">
                      {book.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <BookOpen className="w-8 h-8 text-white/50" />
                    <span className="text-white/70 text-sm font-medium">
                      {book.publisher}
                    </span>
                  </div>
                </div>
              </div>

              {/* Book Info */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {book.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{book.publisher}</span>
                  <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {book.year}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  ISBN: {book.isbn}
                </p>
                <Button variant="outline" size="sm" className="mt-4">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Purchase
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
