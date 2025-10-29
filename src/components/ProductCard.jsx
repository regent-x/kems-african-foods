import { Card, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Heart } from 'lucide-react';
import { useState } from 'react';

function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Card className="h-100 border-0 shadow-sm position-relative overflow-hidden">
        <div className="product-image-container position-relative">
          <Card.Img 
            variant="top" 
            src={product.image} 
            alt={product.name}
            style={{ transition: 'transform 0.5s ease' }}
          />
          
          {/* Badge */}
          {product.badge && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="product-category-badge"
            >
              {product.badge}
            </motion.div>
          )}

          {/* Category */}
          <Badge 
            bg="light" 
            text="dark"
            className="position-absolute bottom-0 start-0 m-3"
          >
            {product.category}
          </Badge>

          {/* Quick action buttons */}
          <motion.div
            className="position-absolute top-0 end-0 m-3 d-flex flex-column gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              className="btn btn-light rounded-circle p-2 shadow-sm"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart 
                size={18} 
                fill={isFavorite ? "currentColor" : "none"} 
                className={isFavorite ? "text-danger" : ""}
              />
            </motion.button>
            
            <motion.button
              className="btn btn-light rounded-circle p-2 shadow-sm"
              whileHover={{ scale: 1.2, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
            >
              <Eye size={18} />
            </motion.button>
          </motion.div>
        </div>

        <Card.Body className="d-flex flex-column">
          <Card.Title className="h5 mb-2">{product.name}</Card.Title>
          
          <div className="d-flex align-items-center justify-content-between mb-3">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Card.Text className="h4 text-primary-green fw-bold mb-0 product-price">
                ${product.price.toFixed(2)}
              </Card.Text>
            </motion.div>
            
            <div className="text-warning small">
              ★★★★★ <span className="text-muted">(4.9)</span>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-auto"
          >
            <Button 
              variant="primary" 
              className="w-100 btn-add-to-cart d-flex align-items-center justify-content-center gap-2"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </Button>
          </motion.div>
        </Card.Body>

        {/* Shine effect on hover */}
        <motion.div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
            pointerEvents: 'none'
          }}
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '200%' : '-100%' }}
          transition={{ duration: 0.6 }}
        />
      </Card>
    </motion.div>
  );
}

export default ProductCard;