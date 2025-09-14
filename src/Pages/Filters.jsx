import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
export const Filters = ({
  searchQuery,
  onSearchChange,
  vegFilter,
  nonVegFilter,
  onVegToggle,
  onNonVegToggle
}) => {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search dishes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-10 h-12 text-base border-2 focus:border-food-primary"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-muted"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Diet Filters */}
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <Button
          variant={vegFilter ? "default" : "outline"}
          onClick={onVegToggle}
          size="sm"
          className={
            "flex items-center gap-2 flex-1 sm:flex-none min-w-20 " +
            (vegFilter
              ? "bg-food-veg hover:bg-food-veg/90 text-white"
              : "border-food-veg/30 text-food-veg hover:bg-food-veg hover:text-white")
          }
        >
          <div className="w-3 h-3 rounded-full bg-food-veg" />
          Veg
        </Button>

        <Button
          variant={nonVegFilter ? "default" : "outline"}
          onClick={onNonVegToggle}
          size="sm"
          className={
            "flex items-center gap-2 flex-1 sm:flex-none min-w-20 " +
            (nonVegFilter
              ? "bg-food-non-veg hover:bg-food-non-veg/90 text-white"
              : "border-food-non-veg/30 text-food-non-veg hover:bg-food-non-veg hover:text-white")
          }
        >
          <div className="w-3 h-3 rounded-full bg-food-non-veg" />
          Non-Veg
        </Button>
      </div>
    </div>
  );
};
