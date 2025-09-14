import React from "react";
const MEAL_TYPES = [
  { key: "STARTER", label: "Starter" },
  { key: "MAIN COURSE", label: "Main Course" },
  { key: "DESSERT", label: "Dessert" },
  { key: "SIDES", label: "Sides" }
];

export const MenuTabs = ({ activeTab, onTabChange, counts }) => {
  return (
    <div className="bg-muted rounded-lg p-1 overflow-x-auto">
      <div className="flex space-x-1 min-w-max md:min-w-0">
        {MEAL_TYPES.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            className={
              "flex-1 px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 " +
              "relative overflow-hidden whitespace-nowrap min-w-20 sm:min-w-24 " +
              (activeTab === key
                ? "bg-gradient-to-r from-food-primary to-food-secondary text-white shadow-lg"
                : "text-muted-foreground hover:text-foreground hover:bg-accent")
            }
          >
            <span className="relative z-10">{label}</span>
            {counts[key] > 0 && (
              <span
                className={
                  "absolute -top-1 -right-1 min-w-4 h-4 sm:min-w-5 sm:h-5 rounded-full text-xs flex items-center justify-center " +
                  (activeTab === key
                    ? "bg-white text-food-primary"
                    : "bg-food-primary text-white")
                }
              >
                {counts[key]}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
