import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const destinations = [
    { name: "India Gate", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80" },
    { name: "Great Wall", image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80" },
    { name: "Eiffel Tower", image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80" },
    { name: "Statue of Liberty", image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80" },
    { name: "Sydney Opera", image: "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=800&q=80" },
    { name: "Mount Everest", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80" },
    { name: "Stonehenge", image: "https://images.unsplash.com/photo-1599833975787-5d9f1b5f5f8f?w=800&q=80" },
    { name: "Chichen Itza", image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80" },
    { name: "Christ Redeemer", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80" },
    { name: "Colosseum", image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80" },
    { name: "Great Pyramid", image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800&q=80" },
    { name: "Machu Picchu", image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80" },
    { name: "Taj Mahal", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background py-20 px-4">
      {/* Destination Image Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="grid grid-cols-7 gap-4 animate-[scroll_60s_linear_infinite]">
          {[...destinations, ...destinations].map((dest, idx) => (
            <div key={idx} className="relative aspect-square overflow-hidden rounded-lg">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover hover:scale-110 transition-smooth"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Embark on Electrifying
            <br />
            Adventures with
          </h1>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            TrailQuest
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto pt-4">
            Your trusted trip planner and adventure guide.
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <Button 
            variant="default" 
            size="lg" 
            className="text-lg px-8 py-6 shadow-glow"
            onClick={() => navigate('/plan-trip')}
          >
            Plan a Trip, It's Free
          </Button>
        </div>
      </div>

      {/* Floating Destination Images */}
      <div className="relative z-5 w-full max-w-7xl mx-auto mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
          {destinations.map((dest, idx) => (
            <div
              key={idx}
              className="relative aspect-square overflow-hidden rounded-lg shadow-card hover:shadow-glow transition-smooth hover:scale-105 cursor-pointer"
              style={{
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-smooth flex items-end p-3">
                <span className="text-xs font-medium text-foreground">{dest.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second row of images */}
      <div className="relative z-5 w-full max-w-7xl mx-auto mt-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {destinations.slice(0, 6).map((dest, idx) => (
            <div
              key={`row2-${idx}`}
              className="relative aspect-square overflow-hidden rounded-lg shadow-card hover:shadow-glow transition-smooth hover:scale-105 cursor-pointer"
              style={{
                animationDelay: `${(idx + destinations.length) * 0.1}s`,
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-smooth flex items-end p-3">
                <span className="text-xs font-medium text-foreground">{dest.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
