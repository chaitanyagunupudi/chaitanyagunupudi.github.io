import { useState } from 'react';
import { Mail, MapPin, Send, Linkedin, Globe, GraduationCap, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-card/30" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 organic-shape blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent/10 organic-shape-alt blur-2xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Let's collaborate</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Interested in collaboration, consulting, or cloud infrastructure solutions?
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6">
                Let's Connect
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I'm always open to discussing cloud infrastructure projects, AI solutions, 
                cybersecurity consulting, or exploring new collaboration opportunities. 
                Feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              <a 
                href="mailto:chaitanya.gunupudi970@gmail.com"
                className="flex items-center gap-4 p-5 card-organic group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                    chaitanya.gunupudi970@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 card-organic">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-foreground font-medium">
                    University of Maryland Research Center<br />
                    <span className="text-sm text-muted-foreground">College Park, Maryland, United States</span>
                  </p>
                </div>
              </div>

              <a 
                href="https://orcid.org/0009-0008-7931-9896"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 card-organic group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ORCID</p>
                  <p className="text-accent font-mono text-sm font-medium">
                    0009-0008-7931-9896
                  </p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-4">
              {[
                { icon: Linkedin, href: 'https://www.linkedin.com/in/chaitanyagunupudi', label: 'LinkedIn' },
                { icon: Globe, href: 'https://topmate.io/chaitanya_gunupudi/', label: 'Topmate' },
                { icon: GraduationCap, href: 'https://orcid.org/0009-0008-7931-9896', label: 'ORCID' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-card border border-border rounded-xl hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-warm transition-all duration-300 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-organic p-8 md:p-10">
            <h3 className="text-xl md:text-2xl font-display font-semibold mb-8">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    className="bg-background/50 border-border rounded-xl h-12 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="bg-background/50 border-border rounded-xl h-12 focus:border-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-foreground">
                  Subject
                </label>
                <Input
                  id="subject"
                  placeholder="What's this about?"
                  required
                  className="bg-background/50 border-border rounded-xl h-12 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  rows={5}
                  required
                  className="bg-background/50 border-border rounded-xl resize-none focus:border-primary"
                />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full shadow-glow" disabled={isSubmitting}>
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
