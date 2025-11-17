import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import.meta.env.VITE_GEMINI_API_KEY ;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { destination, duration, budget, travelers } = await req.json();
    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    
    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    console.log("Generating itinerary for:", { destination, duration, budget, travelers });

    const systemPrompt = `You are an expert travel planner. Create detailed, personalized travel itineraries based on user preferences. 
    Format your response as a structured day-by-day itinerary with:
    - Daily activities and attractions
    - Recommended restaurants and cuisine
    - Accommodation suggestions
    - Transportation tips
    - Budget considerations
    - Local customs and tips
    
    Make the itinerary practical, engaging, and tailored to the traveler's profile.`;

    const userPrompt = `Create a ${duration} travel itinerary for ${destination}.
    Budget: ${budget}
    Traveling with: ${travelers}
    
    Please provide a detailed day-by-day plan that fits this budget and travel style.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `${systemPrompt}\n\n${userPrompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const itinerary = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!itinerary) {
      throw new Error("No itinerary generated");
    }

    console.log("Itinerary generated successfully");

    return new Response(
      JSON.stringify({ itinerary }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
