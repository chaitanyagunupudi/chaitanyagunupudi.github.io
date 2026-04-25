import { BookOpen, Calendar, Clock } from 'lucide-react';

const bookChapters = [
  {
    title: 'Chapter 3: Cloud Computing Foundations for Next-Gen Healthcare Systems',
    publisher: 'Cambridge Scholars Publishing',
    status: 'Yet to be Published',
    description: 'Exploring cloud computing architectures and their applications in modern healthcare systems.',
    coverColor: 'from-blue-600 to-indigo-600',
  },
  {
    title: 'Chapter 1: Sintering Technologies in Materials Design and Processing',
    publisher: 'IntechOpen Journal',
    status: 'Under Review',
    description: 'Comprehensive analysis of sintering technologies and their role in advanced materials engineering.',
    coverColor: 'from-emerald-600 to-teal-600',
  },
  {
    title: 'Chapter 6: Managing AI Hallucinations in Enterprise Metaverse Platforms',
    publisher: 'IGI Global Scientific Publishing',
    status: 'Yet to be Published',
    description: 'Strategies for detecting and mitigating AI hallucinations in enterprise metaverse environments.',
    coverColor: 'from-purple-600 to-pink-600',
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
            Book chapters in progress with leading academic publishers
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bookChapters.map((book, index) => (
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
                {/* Status Badge */}
                <div className="absolute -top-2 -right-2 px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
                  <Clock className="w-3 h-3" />
                  {book.status}
                </div>
              </div>

              {/* Book Info */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {book.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{book.publisher}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-primary font-medium">
                  <Clock className="w-3 h-3" />
                  {book.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
