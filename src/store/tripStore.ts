import { create } from 'zustand';

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  cost: string;
}

interface TripState {
  activeTripId: string | null;
  destination: string;
  budget: string;
  duration: string;
  itinerary: ItineraryItem[];
  setActiveTrip: (id: string, data: any) => void;
  clearActiveTrip: () => void;
  updateItinerary: (items: ItineraryItem[]) => void;
  optimizeTrip: () => void;
  regenerateDay: () => void;
}

export const useTripStore = create<TripState>((set) => ({
  activeTripId: null,
  destination: "",
  budget: "$0",
  duration: "",
  itinerary: [],

  setActiveTrip: (id, data) => set({
    activeTripId: id,
    destination: data.destination || "Tokyo, Japan",
    budget: data.budget || "$1,250",
    duration: data.duration || "3 Days",
    itinerary: data.itinerary || []
  }),

  clearActiveTrip: () => set({
    activeTripId: null,
    destination: "",
    budget: "$0",
    duration: "",
    itinerary: []
  }),

  updateItinerary: (items) => set({ itinerary: items }),

  optimizeTrip: () => set((state) => {
    // Simulate AI optimization (e.g., reordering, tweaking costs)
    const optimized = [...state.itinerary].map(item => ({
      ...item,
      cost: item.cost === 'Free' ? 'Free' : `$${Math.max(10, parseInt(item.cost.replace('$', '')) - 5)}`
    })).sort(() => Math.random() - 0.5); // Mock shuffle optimization

    return { itinerary: optimized, budget: "$1,150" }; // Lower budget after optimization
  }),

  regenerateDay: () => set((state) => {
    // Simulate AI regeneration of a day
    const newItems = [
      { id: "new1", time: "08:00 AM", title: "Hidden Cafe Breakfast", description: "AI suggested local spot.", cost: "$12" },
      { id: "new2", time: "11:30 AM", title: "Secret Garden Tour", description: "Off the beaten path.", cost: "Free" },
      { id: "new3", time: "02:00 PM", title: "Local Market Tasting", description: "Sample authentic street food.", cost: "$25" },
      { id: "new4", time: "06:30 PM", title: "Sunset Viewpoint", description: "Best panoramic view in the city.", cost: "Free" },
    ];
    return { itinerary: newItems };
  })
}));
