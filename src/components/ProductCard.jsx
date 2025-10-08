import React from 'react';
import PropTypes from 'prop-types';

function ProductCard({ product, onAddToCart, onViewDetails }) {

    // ฟังก์ชันเรนเดอร์ดาว
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const totalStars = 5;

        const stars = [];

        for (let i = 0; i < fullStars; i++) {
            stars.push(<span key={`full-${i}`} style={{ color: '#FFD700' }}>★</span>);
        }

        if (hasHalfStar) {
            stars.push(<span key="half" style={{ color: '#FFD700' }}>☆</span>); 
        }

        const remaining = totalStars - stars.length;
        for (let i = 0; i < remaining; i++) {
            stars.push(<span key={`empty-${i}`} style={{ color: '#ccc' }}>★</span>);
        }

        return stars;
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img 
                    src={product.image} 
                    alt={product.name}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/300x300/cccccc/666666?text=No+Image';
                    }}
                />
                {/* ป้ายส่วนลด (ถ้ามีส่วนลดมากกว่า 0) */}
                {product.discount > 0 && (
                    <div 
                        style={{
                            position: 'absolute',
                            top: '8px',
                            left: '8px',
                            background: '#ff4757',
                            color: 'white',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}
                    >
                        -{product.discount}%
                    </div>
                )}
            </div>
            
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="product-rating">
                    {renderStars(product.rating || 0)}
                    <span className="rating-value"> ({product.rating?.toFixed(1) || '0.0'})</span>
                </div>

                <div className="product-price">
                    <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#e63946' }}>
                        ฿{product.price.toLocaleString()}
                    </span>

                    {/* ถ้ามีราคาเดิม (originalPrice) และราคาลดแล้ว */}
                    {product.discount > 0 && (
                        <span style={{
                            textDecoration: 'line-through',
                            color: '#888',
                            marginLeft: '8px'
                        }}>
                            ฿{product.originalPrice?.toLocaleString()}
                        </span>
                    )}
                </div>
                
                <div className="product-actions">
                    <button 
                        className="btn btn-secondary"
                        onClick={() => onViewDetails(product)}
                    >
                        ดูรายละเอียด
                    </button>
                    <button 
                        className="btn btn-primary"
                        onClick={() => onAddToCart(product)}
                        disabled={!product.inStock}
                    >
                        {product.inStock ? 'ใส่ตะกร้า' : 'หมดสินค้า'}
                    </button>
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string.isRequired,
        description: PropTypes.string,
        image: PropTypes.string,
        price: PropTypes.number.isRequired,
        originalPrice: PropTypes.number,  
        discount: PropTypes.number,        
        inStock: PropTypes.bool.isRequired,
        rating: PropTypes.number,
        category: PropTypes.string,
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductCard;
