import { MapPin, Clock, DollarSign, Users, Loader2 } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";

const destinations = [
  {
    name: "Taj Mahal, Agra",
    description: "Marvel at the iconic white marble mausoleum, a UNESCO World Heritage Site and symbol of eternal love.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop",
    duration: "1-2 Days",
    budget: "Budget Friendly",
    bestTime: "Oct - Mar",
    highlights: ["UNESCO Heritage", "Sunrise View", "Mughal Architecture"],
  },
  {
    name: "Jaipur, Rajasthan",
    description: "Explore the Pink City's majestic palaces, forts, and vibrant bazaars filled with traditional handicrafts.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop",
    duration: "2-3 Days",
    budget: "Moderate",
    bestTime: "Nov - Feb",
    highlights: ["Amber Fort", "City Palace", "Hawa Mahal"],
  },
  {
    name: "Kerala Backwaters",
    description: "Experience serene houseboat cruises through palm-fringed canals and lush tropical landscapes.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop",
    duration: "3-4 Days",
    budget: "Moderate",
    bestTime: "Sep - Mar",
    highlights: ["Houseboat Stay", "Ayurveda Spa", "Wildlife"],
  },
  {
    name: "Goa Beaches",
    description: "Relax on golden beaches, enjoy water sports, and explore Portuguese colonial architecture.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop",
    duration: "3-5 Days",
    budget: "Budget to Luxury",
    bestTime: "Nov - Feb",
    highlights: ["Beach Parties", "Water Sports", "Nightlife"],
  },
  {
    name: "Varanasi, Uttar Pradesh",
    description: "Witness ancient spiritual rituals on the ghats of the holy Ganges River in India's oldest city.",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop",
    duration: "2-3 Days",
    budget: "Budget Friendly",
    bestTime: "Oct - Mar",
    highlights: ["Ganga Aarti", "Temples", "Boat Ride"],
  },
  {
    name: "Ladakh",
    description: "Adventure through breathtaking Himalayan landscapes, pristine lakes, and ancient monasteries.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    duration: "5-7 Days",
    budget: "Moderate to Luxury",
    bestTime: "May - Sep",
    highlights: ["Pangong Lake", "Mountain Passes", "Monasteries"],
  },
  {
    name: "Udaipur, Rajasthan",
    description: "Discover the City of Lakes with stunning palaces, romantic boat rides, and rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800&auto=format&fit=crop",
    duration: "2-3 Days",
    budget: "Moderate",
    bestTime: "Oct - Mar",
    highlights: ["Lake Pichola", "City Palace", "Sunset Views"],
  },
  {
    name: "Rishikesh, Uttarakhand",
    description: "Experience yoga capital of the world with river rafting, spiritual retreats, and Himalayan views.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop",
    duration: "2-4 Days",
    budget: "Budget Friendly",
    bestTime: "Sep - Nov, Mar - May",
    highlights: ["Yoga Retreats", "River Rafting", "Lakshman Jhula"],
  },
  {
    name: "Mumbai, Maharashtra",
    description: "Explore India's financial capital with Bollywood glamour, colonial architecture, and street food.",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800&auto=format&fit=crop",
    duration: "2-3 Days",
    budget: "Moderate to Luxury",
    bestTime: "Nov - Feb",
    highlights: ["Gateway of India", "Marine Drive", "Street Food"],
  },
];

const Destinations = () => {
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null);
  const [itinerary, setItinerary] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const { toast } = useToast();

  const handleGenerateItinerary = async (destination: typeof destinations[0]) => {
    setSelectedDestination(destination);
    setIsGenerating(true);
    setShowDialog(true);
    setItinerary("");

    try {
      // Map destination budget format to API format
      const budgetMap: Record<string, string> = {
        "Budget Friendly": "budget",
        "Moderate": "moderate",
        "Budget to Luxury": "comfortable",
        "Moderate to Luxury": "luxury"
      };

      const { data, error } = await supabase.functions.invoke('generate-itinerary', {
        body: {
          destination: destination.name,
          duration: destination.duration,
          budget: budgetMap[destination.budget] || "moderate",
          travelers: "solo"
        }
      });

      if (error) throw error;

      setItinerary(data.itinerary);
    } catch (error) {
      console.error('Error generating itinerary:', error);
      toast({
        title: "Error",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive"
      });
      setShowDialog(false);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto max-w-6xl text-center space-y-6">
            <Badge variant="outline" className="mb-4">
              <MapPin className="w-3 h-3 mr-1" />
              Explore India
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              Discover India's Most
              <span className="block gradient-hero bg-clip-text text-transparent">
                Iconic Destinations
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From ancient temples to pristine beaches, experience the diversity and beauty of Incredible India.
            </p>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((destination, index) => (
                <Card
                  key={index}
                  className="overflow-hidden group hover:shadow-elegant transition-smooth cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <Badge className="absolute top-4 right-4 gradient-hero border-0">
                      {destination.bestTime}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{destination.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {destination.description}
                      </p>
                    </div>

                    {/* Meta Info */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{destination.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span>{destination.budget}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.map((highlight, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <Button 
                      variant="outline" 
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-smooth"
                      onClick={() => handleGenerateItinerary(destination)}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto max-w-4xl text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Start Your
              <span className="block gradient-hero bg-clip-text text-transparent">
                Indian Adventure?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Let AI help you plan the perfect itinerary based on your preferences, budget, and travel style.
            </p>
            <Button variant="hero" size="lg" className="shadow-glow">
              <Users className="w-5 h-5" />
              Start Planning Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />

      {/* Itinerary Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedDestination?.name} Itinerary
            </DialogTitle>
          </DialogHeader>
          
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Generating your personalized itinerary...</p>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <ReactMarkdown>{itinerary}</ReactMarkdown>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Destinations;
