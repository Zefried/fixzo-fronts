import { useEffect, useState, useContext } from "react";
import api from "../../../../api/axios";
import { AuthContext } from "../../../../Context/AuthContext";
import './ViewCategory.css';

type Category = {
  id: number;
  name: string;
  category_image_url: string | null;
  recursive_children: Category[];
};

export const ViewCategory = () => {
  const authContext = useContext(AuthContext);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get<Category[]>("/categories", {
          headers: {
            Authorization: `Bearer ${authContext?.token}`,
          },
        });

        setCategories(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const renderCategories = (categoryList: Category[]) => {
    return categoryList.map((category) => (
      <details key={category.id}>
        <summary>{category.name}</summary>

        {category.category_image_url && (
          <div>
            <img
              src={category.category_image_url}
              alt={category.name}
              width="120"
            />
          </div>
        )}

        {category.recursive_children.length > 0 && (
          <div style={{ paddingLeft: "20px" }}>
            {renderCategories(category.recursive_children)}
          </div>
        )}
      </details>
    ));
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Categories</h1>

      {renderCategories(categories)}
    </div>
  );
};