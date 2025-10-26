import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

interface ServiceItem {
  id: string;
  description: string;
  display_order: number;
}

interface ServiceCategory {
  id: string;
  title: string;
  image_url: string;
  alt_text: string;
  display_order: number;
  items?: ServiceItem[];
}

const AdminServices: React.FC = () => {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [newItemText, setNewItemText] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data: cats, error: catsError } = await supabase
        .from("service_categories")
        .select("*")
        .order("display_order");

      if (catsError) throw catsError;

      const categoriesWithItems = await Promise.all(
        (cats || []).map(async (cat) => {
          const { data: items } = await supabase
            .from("service_items")
            .select("*")
            .eq("category_id", cat.id)
            .order("display_order");

          return { ...cat, items: items || [] };
        })
      );

      setCategories(categoriesWithItems);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddItem = async (categoryId: string) => {
    if (!newItemText.trim()) return;

    try {
      const category = categories.find((c) => c.id === categoryId);
      const maxOrder = Math.max(
        0,
        ...(category?.items?.map((i) => i.display_order) || [0])
      );

      const { error } = await supabase.from("service_items").insert({
        category_id: categoryId,
        description: newItemText,
        display_order: maxOrder + 1,
      });

      if (error) throw error;

      setNewItemText("");
      fetchServices();
    } catch (error) {
      console.error("Failed to add item:", error);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!confirm("Are you sure you want to delete this service item?")) return;

    try {
      const { error } = await supabase
        .from("service_items")
        .delete()
        .eq("id", itemId);

      if (error) throw error;
      fetchServices();
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  const handleUpdateItem = async (itemId: string, newDescription: string) => {
    try {
      const { error } = await supabase
        .from("service_items")
        .update({ description: newDescription })
        .eq("id", itemId);

      if (error) throw error;
      fetchServices();
      setEditingItem(null);
    } catch (error) {
      console.error("Failed to update item:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Services Management
        </h1>
        <Button
          onClick={() => setShowAddCategory(!showAddCategory)}
          className="bg-rose-600 hover:bg-rose-700 w-full sm:w-auto"
        >
          {showAddCategory ? "Cancel" : "Add Category"}
        </Button>
      </div>

      {showAddCategory && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Add New Category</h3>
          <p className="text-sm text-gray-600 mb-4">
            Note: Adding categories requires updating image assets. For now, you
            can only manage service items.
          </p>
          <Button onClick={() => setShowAddCategory(false)} variant="outline">
            Close
          </Button>
        </div>
      )}

      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {category.title}
                </h2>
                <p className="text-sm text-gray-500">{category.alt_text}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {category.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 bg-gray-50 rounded-lg"
                >
                  {editingItem === item.id ? (
                    <input
                      type="text"
                      defaultValue={item.description}
                      onBlur={(e) => handleUpdateItem(item.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleUpdateItem(item.id, e.currentTarget.value);
                        }
                      }}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-rose-500"
                      autoFocus
                    />
                  ) : (
                    <p className="text-gray-700 flex-1">{item.description}</p>
                  )}
                  <div className="flex gap-2">
                    {editingItem === item.id ? (
                      <Button
                        onClick={() => setEditingItem(null)}
                        size="sm"
                        variant="outline"
                        className="flex-1 sm:flex-none"
                      >
                        Cancel
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => setEditingItem(item.id)}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none"
                        >
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteItem(item.id)}
                          size="sm"
                          className="bg-red-600 hover:bg-red-700 flex-1 sm:flex-none"
                        >
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAddItem(category.id);
                  }
                }}
                placeholder="Add new service item..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
              />
              <Button
                onClick={() => handleAddItem(category.id)}
                className="bg-green-600 hover:bg-green-700 w-full sm:w-auto whitespace-nowrap"
              >
                Add Item
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminServices;
