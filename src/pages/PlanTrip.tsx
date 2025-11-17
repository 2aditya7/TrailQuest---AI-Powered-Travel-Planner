import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Calendar, DollarSign, Users, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

const PlanTrip = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    destination: "",
    duration: "",
    budget: "",
    travelers: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setItinerary(null);

    try {
      const { data, error } = await supabase.functions.invoke('generate-itinerary', {
        body: formData
      });

      if (error) {
        throw error;
      }

      if (data?.itinerary) {
        setItinerary(data.itinerary);
        toast({
          title: "Itinerary Generated!",
          description: "Your personalized travel plan is ready.",
        });
      }
    } catch (error) {
      console.error("Error generating itinerary:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Plan Your Dream Trip
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your travel preferences and we'll create a personalized itinerary for you
            </p>
          </div>

          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
              <CardDescription>
                Answer a few questions to get started with your personalized travel plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Destination */}
                <div className="space-y-2">
                  <Label htmlFor="destination" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Where do you want to go?
                  </Label>
                  <Input
                    id="destination"
                    placeholder="e.g., Paris, Tokyo, Bali"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    required
                  />
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <Label htmlFor="duration" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    How long is your trip?
                  </Label>
                  <Select
                    value={formData.duration}
                    onValueChange={(value) => setFormData({ ...formData, duration: value })}
                    required
                  >
                    <SelectTrigger id="duration">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-3">1-3 days</SelectItem>
                      <SelectItem value="4-7">4-7 days</SelectItem>
                      <SelectItem value="8-14">1-2 weeks</SelectItem>
                      <SelectItem value="15-30">2-4 weeks</SelectItem>
                      <SelectItem value="30+">More than a month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Budget */}
                <div className="space-y-2">
                  <Label htmlFor="budget" className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    What is your budget?
                  </Label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) => setFormData({ ...formData, budget: value })}
                    required
                  >
                    <SelectTrigger id="budget">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget (Under $1000)</SelectItem>
                      <SelectItem value="moderate">Moderate ($1000-$3000)</SelectItem>
                      <SelectItem value="comfortable">Comfortable ($3000-$5000)</SelectItem>
                      <SelectItem value="luxury">Luxury ($5000+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Travelers */}
                <div className="space-y-2">
                  <Label htmlFor="travelers" className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Who are you traveling with?
                  </Label>
                  <Select
                    value={formData.travelers}
                    onValueChange={(value) => setFormData({ ...formData, travelers: value })}
                    required
                  >
                    <SelectTrigger id="travelers">
                      <SelectValue placeholder="Select travel companions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">Solo</SelectItem>
                      <SelectItem value="couple">Couple</SelectItem>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="friends">Friends</SelectItem>
                      <SelectItem value="group">Group</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" size="lg" variant="hero" disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Generate My Itinerary"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {itinerary && (
            <Card className="shadow-elegant mt-8">
              <CardHeader>
                <CardTitle>Your Personalized Itinerary</CardTitle>
                <CardDescription>
                  Here's your custom travel plan for {formData.destination}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                  {itinerary}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlanTrip;
