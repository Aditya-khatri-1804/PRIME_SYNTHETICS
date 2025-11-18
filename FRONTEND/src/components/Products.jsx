  import React, { useState, useEffect } from 'react';
  import { useDispatch } from 'react-redux';
  import { useLocation } from 'react-router-dom';
  import { addToCart } from '../redux/cartSlice';

  export default function Products() {
    const dispatch = useDispatch();
    const location = useLocation();
    const selectedCategoryName = location.state?.selected || null;

    const [categoriesTree, setCategoriesTree] = useState([]);
    const [productsFromDB, setProductsFromDB] = useState([]);
    const [expandedMainCatId, setExpandedMainCatId] = useState(null);
    const [selectedSubcatId, setSelectedSubcatId] = useState(null);

    useEffect(() => {
      // Fetch category tree
      fetch('http://localhost:5000/api/categories_tree')
        .then(res => res.json())
        .then(tree => {
          setCategoriesTree(tree);
          console.log('Tree:', tree);

          if (selectedCategoryName) {
            // Try match main
            const mainCat = tree.find(m => m.name === selectedCategoryName);
            if (mainCat) {
              setExpandedMainCatId(mainCat.id);
            } else {
              for (let m of tree) {
                const sub = m.subcategories.find(s => s.name === selectedCategoryName);
                if (sub) {
                  setExpandedMainCatId(m.id);
                  setSelectedSubcatId(sub.id);
                  break;
                }
              }
            }
          }
        })
        .catch(err => console.error('Error fetch categories:', err));

      // Fetch products
      fetch('http://localhost:5000/api/products')
        .then(res => res.json())
        .then(data => {
          setProductsFromDB(data);
          console.log('Products:', data);
        })
        .catch(err => console.error('Error fetch products:', err));
    }, [selectedCategoryName]);

    const toggleMainCategory = (id) => {
      setExpandedMainCatId(expandedMainCatId === id ? null : id);
      setSelectedSubcatId(null);
    };

    const handleSubcatClick = (id) => {
      setSelectedSubcatId(id);
    };

const filteredProducts = productsFromDB.filter(prod => {
  if (selectedSubcatId) return prod.subcategory_id === selectedSubcatId;
  if (expandedMainCatId) {
    // Show all products under this main category (including subcategories)
    return prod.main_category_id === expandedMainCatId;
  }
  return false;
});

    const handleAddToCart = (prod) => {
      dispatch(addToCart(prod));
      alert(`✅ ${prod.product_name} added to cart`);
    };

    return (
      <div style={{ display: 'flex', padding: 20 }}>
        <nav style={{ width: 250, borderRight: '1px solid #ddd', paddingRight: 15 }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {categoriesTree.map(main => (
              <li key={main.id}>
                <div
                  onClick={() => toggleMainCategory(main.id)}
                  style={{
                    cursor: 'pointer',
                    padding: '10px 15px',
                    backgroundColor: expandedMainCatId === main.id ? '#ffe6e6' : 'transparent',
                    fontWeight: expandedMainCatId === main.id ? 'bold' : 'normal',
                    borderLeft: expandedMainCatId === main.id ? '4px solid #c81b14' : '4px solid transparent',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  {main.name}
                  <span>{expandedMainCatId === main.id ? '▲' : '▼'}</span>
                </div>
                {expandedMainCatId === main.id && main.subcategories && (
                  <ul style={{ paddingLeft: 20 }}>
                    {main.subcategories.map(sub => (
                      <li
                        key={sub.id}
                        onClick={() => handleSubcatClick(sub.id)}
                        style={{
                          cursor: 'pointer',
                          padding: '7px 10px',
                          backgroundColor: selectedSubcatId === sub.id ? '#ffd6d6' : 'transparent',
                          borderLeft: selectedSubcatId === sub.id ? '4px solid #c81b14' : '4px solid transparent',
                          fontWeight: selectedSubcatId === sub.id ? 'bold' : 'normal'
                        }}
                      >
                        {sub.name}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <main style={{ flexGrow: 1, paddingLeft: 30 }}>
          {(expandedMainCatId || selectedSubcatId) ? (
            <>
              <h2 style={{ marginBottom: 20 }}>
                {selectedSubcatId
                  ? categoriesTree
                      .find(m => m.id === expandedMainCatId)
                      ?.subcategories.find(s => s.id === selectedSubcatId)
                      ?.name
                  : categoriesTree.find(m => m.id === expandedMainCatId)?.name}
              </h2>
              {filteredProducts.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                  {filteredProducts.map(prod => (
                    <div
                      key={prod.id}
                      style={{
                        border: '1px solid #ccc',
                        borderRadius: 8,
                        padding: 20,
                        width: 300,
                        backgroundColor: '#fff',
                        boxShadow: '0 0 10px rgba(0,0,0,0.1)'
                      }}
                    >
                      <h4>{prod.product_name}</h4>
                      <p><strong>Description:</strong> {prod.description}</p>
                      <p><strong>Price:</strong> ₹{prod.price}</p>
                      <button
                        onClick={() => handleAddToCart(prod)}
                        style={{
                          marginTop: 10,
                          padding: '10px 15px',
                          backgroundColor: '#c81b14',
                          color: '#fff',
                          border: 'none',
                          borderRadius: 5,
                          cursor: 'pointer'
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No products found for this category.</p>
              )}
            </>
          ) : (
            <h3>Please select a category to view products.</h3>
          )}
        </main>
      </div>
    );
  }


  