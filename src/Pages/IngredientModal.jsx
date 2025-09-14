import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { mockIngredients } from "@/Data/MockDishes";
export const IngredientModal = ({ dish, isOpen, onClose }) => {
  if (!dish) return null;

  const ingredients = mockIngredients[dish.id] || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {dish.image && (
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-32 sm:w-16 sm:h-16 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <DialogTitle className="text-lg sm:text-xl font-bold text-foreground">
                {dish.name}
              </DialogTitle>
              <Badge
                variant="secondary"
                className={
                  "mt-1 " +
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
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-muted-foreground">{dish.description}</p>

          <div>
            <h4 className="font-semibold mb-3 text-foreground">Ingredients:</h4>
            {ingredients.length > 0 ? (
              <div className="space-y-2">
                {ingredients.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className="flex justify-between items-center py-2 px-3 bg-muted/50 rounded-lg"
                  >
                    <span className="font-medium text-foreground">
                      {ingredient.name}
                    </span>
                    <span className="text-muted-foreground">
                      {ingredient.quantity} {ingredient.unit}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                No ingredients available for this dish.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
