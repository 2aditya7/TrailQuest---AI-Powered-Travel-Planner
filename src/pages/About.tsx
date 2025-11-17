import { Target, Users, Award, Heart, Sparkles, Mountain } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const values = [
  {
    icon: Heart,
    title: "Passion for Travel",
    description: "We believe travel transforms lives and creates unforgettable memories.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction and experience are at the heart of everything we do.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Leveraging cutting-edge AI to make travel planning effortless.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to delivering the highest quality recommendations.",
  },
];

const team = [
  {
    role: "AI Technology",
    description: "Powered by advanced algorithms to provide personalized travel insights.",
  },
  {
    role: "Travel Experts",
    description: "Curated database of verified destinations and authentic reviews.",
  },
  {
    role: "Community",
    description: "50,000+ travelers sharing experiences and recommendations.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto max-w-4xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm shadow-card border border-border/50">
              <Mountain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">About TrailQuest</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold">
              Your Journey Begins
              <span className="block gradient-hero bg-clip-text text-transparent">
                With Us
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're on a mission to revolutionize travel planning by combining artificial intelligence with authentic travel experiences.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge variant="outline" className="mb-2">
                  <Target className="w-3 h-3 mr-1" />
                  Our Mission
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold">
                  Making Travel Planning
                  <span className="block gradient-hero bg-clip-text text-transparent">
                    Simple & Enjoyable
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  TrailQuest was born from a simple idea: travel planning should be exciting, not overwhelming. We combine the power of AI with real-world travel data to help you discover destinations that match your unique preferences.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're a budget backpacker or a luxury traveler, seeking adventure or relaxation, our intelligent platform adapts to your needs, providing personalized recommendations backed by verified reviews and up-to-date information.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop"
                  alt="Travel planning"
                  className="rounded-2xl shadow-elegant"
                />
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-card border border-border">
                  <div className="text-3xl font-bold gradient-hero bg-clip-text text-transparent">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Travelers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="p-6 space-y-4 hover:shadow-elegant transition-smooth text-center group"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl gradient-hero flex items-center justify-center group-hover:scale-110 transition-bounce">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Powered By <span className="gradient-hero bg-clip-text text-transparent">Innovation</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform combines technology, expertise, and community to deliver exceptional travel experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="p-8 space-y-3 hover:shadow-elegant transition-smooth">
                  <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">{member.role}</h3>
                  <p className="text-muted-foreground">{member.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent">
                  10K+
                </div>
                <div className="text-muted-foreground">Destinations</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent">
                  50K+
                </div>
                <div className="text-muted-foreground">Active Users</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent">
                  100K+
                </div>
                <div className="text-muted-foreground">Itineraries Created</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent">
                  4.9★
                </div>
                <div className="text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
