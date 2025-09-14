import React,{ useState, useMemo } from "react";
import { MenuTabs } from "./MenuTabs";
import { Filters as SearchAndFilters } from "./Filters";
import { DishCard } from "./DishCard";
import { IngredientModal } from "./IngredientModal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockDishes } from "@/Data/MockDishes";
import { ShoppingCart } from "lucide-react";

export const DishList = () => {
  const [activeTab, setActiveTab] = useState("STARTER");
  const [searchQuery, setSearchQuery] = useState("");
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState(new Set());
  const [selectedDish, setSelectedDish] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter dishes based on current tab and filters
  const filteredDishes = useMemo(() => {
    return mockDishes.filter((dish) => {
      // Filter by meal type
      if (dish.mealType !== activeTab) return false;

      // Filter by search query
      if (searchQuery && !dish.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Filter by diet type
      if (!vegFilter && dish.type === "VEG") return false;
      if (!nonVegFilter && dish.type === "NON-VEG") return false;

      return true;
    });
  }, [activeTab, searchQuery, vegFilter, nonVegFilter]);

  // Calculate selection counts by category
  const selectionCounts = useMemo(() => {
    const counts = {
      "STARTER": 0,
      "MAIN COURSE": 0,
      "DESSERT": 0,
      "SIDES": 0,
    };

    mockDishes.forEach((dish) => {
      if (selectedDishes.has(dish.id)) {
        counts[dish.mealType]++;
      }
    });

    return counts;
  }, [selectedDishes]);

  const totalSelectedCount = Array.from(selectedDishes).length;

  const handleToggleSelect = (dishId) => {
    setSelectedDishes((prev) => {
      const newSelected = new Set(prev);
      if (newSelected.has(dishId)) {
        newSelected.delete(dishId);
      } else {
        newSelected.add(dishId);
      }
      return newSelected;
    });
  };

  const handleViewIngredients = (dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-food-primary to-food-secondary bg-clip-text text-transparent mb-2">
            Party Menu Selection
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg px-4">
            Choose your favorite dishes for the perfect party menu
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 pb-20">
          {/* Menu Tabs */}
          <MenuTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            counts={selectionCounts}
          />

          {/* Search and Filters */}
          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            vegFilter={vegFilter}
            nonVegFilter={nonVegFilter}
            onVegToggle={() => setVegFilter(!vegFilter)}
            onNonVegToggle={() => setNonVegFilter(!nonVegFilter)}
          />

          {/* Dishes List */}
          <div className="space-y-3 sm:space-y-4">
            {filteredDishes.length > 0 ? (
              filteredDishes.map((dish, index) => (
                <div
                  key={dish.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <DishCard
                    dish={dish}
                    isSelected={selectedDishes.has(dish.id)}
                    onToggleSelect={handleToggleSelect}
                    onViewIngredients={handleViewIngredients}
                  />
                </div>
              ))
            ) : (
              <Card className="p-6 sm:p-8 text-center animate-fade-in">
                <p className="text-muted-foreground text-base sm:text-lg">
                  No dishes found matching your filters.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try adjusting your search or filter preferences.
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Selection Summary - Fixed Bottom */}
        {totalSelectedCount > 0 && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-sm border-t z-50">
            <div className="container mx-auto max-w-4xl">
              <Card className="p-4 sm:p-6 bg-gradient-to-r from-food-primary/10 to-food-secondary/10 border-food-primary/20 shadow-lg">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:justify-between">
                  <div className="flex items-center gap-3 text-center sm:text-left">
                    <div className="p-2 bg-food-primary rounded-full">
                      <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm sm:text-base">
                        {totalSelectedCount} dish{totalSelectedCount !== 1 ? "es" : ""} selected
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Ready to create your party menu
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="w-full sm:w-auto bg-gradient-to-r from-food-primary to-food-secondary hover:from-food-primary/90 hover:to-food-secondary/90 text-white font-semibold px-6 sm:px-8"
                  >
                    Continue
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Ingredient Modal */}
        <IngredientModal
          dish={selectedDish}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </div>
  );
};