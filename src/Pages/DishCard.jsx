import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Info } from "lucide-react";
export const DishCard = ({ dish, isSelected, onToggleSelect, onViewIngredients }) => {
  return (
    <Card
      className={
        "p-3 sm:p-4 transition-all duration-300 hover:shadow-lg border-2 " +
        "bg-gradient-to-br from-card to-card/50 " +
        (isSelected
          ? "border-food-primary shadow-elevated ring-2 ring-food-primary/20"
          : "border-border hover:border-food-primary/30")
      }
    >
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {/* Image */}
        <div className="w-full h-48 sm:w-24 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
          {dish.image ? (
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
              <h3 className="font-semibold text-foreground text-lg sm:text-xl">{dish.name}</h3>
              <Badge
                variant="secondary"
                className={
                  "w-fit " +
                  (dish.type === "VEG"
                    ? "bg-food-veg/10 text-food-veg border-food-veg/20"
                    : "bg-food-non-veg/10 text-food-non-veg border-food-non-veg/20")
                }
              >
                <div
                  className={
                    "w-2 h-2 rounded-full mr-1 " +
                    (dish.type === "VEG" ? "bg-food-veg" : "bg-food-non-veg")
                  }
                />
                {dish.type}
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {dish.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewIngredients(dish)}
              className="text-food-primary border-food-primary/30 hover:bg-food-primary hover:text-white order-2 sm:order-1"
            >
              <Info className="w-4 h-4 mr-1" />
              Ingredients
            </Button>

            <Button
              onClick={() => onToggleSelect(dish.id)}
              size="sm"
              variant={isSelected ? "default" : "outline"}
              className={
                "min-w-20 order-1 sm:order-2 " +
                (isSelected
                  ? "bg-gradient-to-r from-food-primary to-food-secondary hover:from-food-primary/90 hover:to-food-secondary/90"
                  : "border-food-primary/30 text-food-primary hover:bg-food-primary hover:text-white")
              }
            >
              {isSelected ? (
                <>
                  <Minus className="w-4 h-4 mr-1" />
                  Remove
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
