import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails, isLoading }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOption, setSortOption] = useState('default');
    const [filteredProducts, setFilteredProducts] = useState(products);


    useEffect(() => {
        let tempProducts = [...products];

        if (selectedCategory !== 'all') {
            tempProducts = tempProducts.filter(p => p.category === selectedCategory);
        }

        if (searchQuery.trim() !== '') {
            tempProducts = tempProducts.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        switch (sortOption) {
            case 'price-asc':
                tempProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                tempProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                tempProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                tempProducts.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default:
                break;
        }

        setFilteredProducts(tempProducts);
    }, [products, selectedCategory, searchQuery, sortOption]);

    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ ร้านค้าออนไลน์</h1>
                <p>Lab 3.2 - การสร้าง Components และ Props</p>
            </div>

            <div className="filter-bar">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="all">ทุกหมวดหมู่</option>
                    {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="ค้นหาสินค้า..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="default">จัดเรียงตามค่าเริ่มต้น</option>
                    <option value="price-asc">ราคาต่ำ → สูง</option>
                    <option value="price-desc">ราคาสูง → ต่ำ</option>
                    <option value="name-asc">ชื่อ A → Z</option>
                    <option value="name-desc">ชื่อ Z → A</option>
                </select>
            </div>

            {isLoading && <p style={{ textAlign: 'center' }}>กำลังโหลดสินค้า...</p>}

            {!isLoading && filteredProducts.length > 0 ? (
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </div>
            ) : !isLoading && (
                <p style={{ textAlign: 'center' }}>ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
            )}
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            name: PropTypes.string.isRequired,
            price: PropTypes.number.isRequired,
            category: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            image: PropTypes.string,
            status: PropTypes.string,
            rating: PropTypes.number,
        })
    ).isRequired,
    categories: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            name: PropTypes.string.isRequired,
        })
    ).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired,
    isLoading: PropTypes.bool,
};

ProductList.defaultProps = {
    isLoading: false,
};

export default ProductList;
