import { Pill, Heart, Sparkles, Activity } from 'lucide-react';

interface CategoriesProps {
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

const categories = [
  { id: 'all', name: 'Tous les produits', icon: Pill },
  { id: 'medicaments', name: 'Médicaments', icon: Pill },
  { id: 'vitamines', name: 'Vitamines & Compléments', icon: Heart },
  { id: 'cosmetiques', name: 'Cosmétiques', icon: Sparkles },
  { id: 'materiel', name: 'Matériel médical', icon: Activity },
];

export default function Categories({ selectedCategory, onCategorySelect }: CategoriesProps) {
  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-4 overflow-x-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
