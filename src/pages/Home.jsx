import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Star, Heart, ArrowRight, Sparkles, TrendingUp, Award } from 'lucide-react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import AOS from 'aos';
import ProductCard from '../components/ProductCard';

function Home() {
  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  // Intersection observer for count-up animation
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  // Sample featured products
  const featuredProducts = [
    {
      id: 1,
      name: 'Jollof Rice Mix',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop',
      category: 'Rice & Grains',
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'Palm Oil',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop',
      category: 'Oils & Spices',
      badge: 'New'
    },
    {
      id: 3,
      name: 'Plantain Chips',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1613514785940-daed07799d11?w=500&h=500&fit=crop',
      category: 'Snacks',
      badge: 'Popular'
    },
    {
      id: 4,
      name: 'Egusi Seeds',
      price: 10.99,
      image: 'https://images.unsplash.com/photo-1595855759920-86dbfd56eb0f?w=500&h=500&fit=crop',
      category: 'Seeds & Nuts',
      badge: 'Organic'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="home">
      {/* Hero Section with Animations */}
      <section className="hero-section py-5 position-relative overflow-hidden">
        {/* Floating particles effect */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{zIndex: 0}}>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="position-absolute bg-primary-orange rounded-circle"
              style={{
                width: Math.random() * 10 + 5,
                height: Math.random() * 10 + 5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.1
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <Container className="py-5 position-relative" style={{zIndex: 1}}>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge bg="warning" className="mb-3 px-3 py-2">
                  <Sparkles size={16} className="me-2" />
                  #1 African Food Store
                </Badge>
                
                <h1 className="display-3 fw-bold mb-3">
                  <span className="text-primary-green">Authentic</span>{' '}
                  <span className="text-gradient-animate d-block">African Foods</span>
                </h1>
                
                <motion.h2 
                  className="display-6 fw-bold text-primary-orange mb-4"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Delivered to Your Door
                </motion.h2>
                
                <p className="lead text-muted mb-4 fs-5">
                  Experience the <strong>rich flavors of Africa</strong> with our curated selection 
                  of traditional foods, spices, and ingredients. Fresh, authentic, and delivered fast!
                </p>
                
                <div className="d-flex gap-3 flex-wrap mb-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      as={Link} 
                      to="/shop" 
                      variant="primary" 
                      size="lg"
                      className="px-5"
                    >
                      Shop Now <ArrowRight className="ms-2" size={20} />
                    </Button>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      as={Link} 
                      to="/about" 
                      variant="outline-primary" 
                      size="lg"
                      className="px-5"
                    >
                      Learn More
                    </Button>
                  </motion.div>
                </div>

                {/* Trust indicators */}
                <div className="d-flex gap-4 flex-wrap">
                  <div className="d-flex align-items-center gap-2">
                    <Star className="text-warning" fill="currentColor" size={20} />
                    <span className="fw-semibold">4.9/5 Rating</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <TrendingUp className="text-success" size={20} />
                    <span className="fw-semibold">5,000+ Orders</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <Award className="text-primary-orange" size={20} />
                    <span className="fw-semibold">Premium Quality</span>
                  </div>
                </div>
              </motion.div>
            </Col>
            
            <Col lg={6}>
              <motion.div
                className="hero-image"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800&h=600&fit=crop" 
                  alt="African Foods" 
                  className="img-fluid rounded-4 shadow-lg"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                
                {/* Floating badge */}
                <motion.div
                  className="position-absolute top-0 end-0 m-4 bg-white rounded-4 shadow-lg p-3"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center">
                    <TrendingUp className="text-success mb-2" size={30} />
                    <div className="fw-bold text-primary-green">Fresh Daily</div>
                    <div className="small text-muted">New Arrivals</div>
                  </div>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-4 bg-primary-green text-white">
        <Container>
          <Row className="text-center g-4" ref={statsRef}>
            <Col md={3} sm={6}>
              <motion.div
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5 }}
              >
                <h2 className="display-4 fw-bold mb-0">500+</h2>
                <p className="mb-0">Products</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6}>
              <motion.div
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="display-4 fw-bold mb-0">5K+</h2>
                <p className="mb-0">Happy Customers</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6}>
              <motion.div
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="display-4 fw-bold mb-0">24/7</h2>
                <p className="mb-0">Support</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6}>
              <motion.div
                initial={{ scale: 0 }}
                animate={statsInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="display-4 fw-bold mb-0">100%</h2>
                <p className="mb-0">Authentic</p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <Container>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Row className="g-4">
              <Col md={6} lg={3}>
                <motion.div variants={itemVariants}>
                  <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                    <div className="feature-icon d-flex justify-content-center">
                      <ShoppingBag size={50} strokeWidth={1.5} />
                    </div>
                    <h5 className="text-primary-green mb-3 fw-bold">Authentic Products</h5>
                    <p className="text-muted mb-0">
                      Sourced directly from Africa for genuine taste and quality you can trust
                    </p>
                  </div>
                </motion.div>
              </Col>
              
              <Col md={6} lg={3}>
                <motion.div variants={itemVariants}>
                  <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                    <div className="feature-icon d-flex justify-content-center">
                      <Truck size={50} strokeWidth={1.5} />
                    </div>
                    <h5 className="text-primary-green mb-3 fw-bold">Fast Delivery</h5>
                    <p className="text-muted mb-0">
                      Quick and reliable local delivery straight to your doorstep
                    </p>
                  </div>
                </motion.div>
              </Col>
              
              <Col md={6} lg={3}>
                <motion.div variants={itemVariants}>
                  <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                    <div className="feature-icon d-flex justify-content-center">
                      <Star size={50} strokeWidth={1.5} />
                    </div>
                    <h5 className="text-primary-green mb-3 fw-bold">Quality Guaranteed</h5>
                    <p className="text-muted mb-0">
                      Fresh products with 100% satisfaction guarantee or your money back
                    </p>
                  </div>
                </motion.div>
              </Col>
              
              <Col md={6} lg={3}>
                <motion.div variants={itemVariants}>
                  <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                    <div className="feature-icon d-flex justify-content-center">
                      <Heart size={50} strokeWidth={1.5} />
                    </div>
                    <h5 className="text-primary-green mb-3 fw-bold">Community Focused</h5>
                    <p className="text-muted mb-0">
                      Serving the African diaspora with love, care and cultural pride
                    </p>
                  </div>
                </motion.div>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>


      {/* Featured Products */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <Badge bg="warning" className="mb-3 px-3 py-2">
              <Sparkles size={16} className="me-2" />
              Featured Collection
            </Badge>
            <h2 className="display-4 fw-bold text-primary-green mb-3">
              Our Best Sellers
            </h2>
            <p className="lead text-muted">
              Discover our most popular authentic African foods loved by thousands
            </p>
          </div>
          
          <Row className="g-4 mb-4">
            {featuredProducts.map((product, index) => (
              <Col key={product.id} sm={6} lg={3}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              </Col>
            ))}
          </Row>

          <div className="text-center" data-aos="fade-up" data-aos-delay="400">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                as={Link} 
                to="/shop" 
                variant="secondary" 
                size="lg"
                className="px-5"
              >
                View All Products <ArrowRight className="ms-2" size={20} />
              </Button>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="display-5 fw-bold text-primary-green mb-3">
              What Our Customers Say
            </h2>
            <p className="lead text-muted">
              Real reviews from real people who love our products
            </p>
          </div>

          <Row className="g-4">
            {[
              {
                name: "Amara Johnson",
                location: "New York, USA",
                rating: 5,
                text: "Finally found authentic Nigerian ingredients! The jollof rice mix tastes just like home. Fast delivery and great quality!",
                image: "https://i.pravatar.cc/150?img=1"
              },
              {
                name: "Kwame Mensah",
                location: "Toronto, Canada",
                rating: 5,
                text: "Best African food store online. Everything is fresh and authentic. The palm oil is premium quality. Highly recommend!",
                image: "https://i.pravatar.cc/150?img=3"
              },
              {
                name: "Fatima Ali",
                location: "London, UK",
                rating: 5,
                text: "Amazing service and products! They have everything I need to cook traditional meals. The packaging is excellent too.",
                image: "https://i.pravatar.cc/150?img=5"
              }
            ].map((testimonial, index) => (
              <Col key={index} md={4} data-aos="fade-up" data-aos-delay={index * 100}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="card h-100 border-0 shadow-sm p-4"
                >
                  <div className="d-flex align-items-center mb-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="rounded-circle me-3"
                      width="60"
                      height="60"
                    />
                    <div>
                      <h6 className="mb-0 fw-bold">{testimonial.name}</h6>
                      <small className="text-muted">{testimonial.location}</small>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="text-warning" />
                    ))}
                  </div>
                  
                  <p className="text-muted mb-0">"{testimonial.text}"</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="py-5">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient p-5 rounded-4 text-center position-relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #2D5016 0%, #1f3a0f 100%)',
            }}
          >
            {/* Decorative elements */}
            <motion.div
              className="position-absolute"
              style={{ top: '10%', left: '10%', opacity: 0.1 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={100} color="white" />
            </motion.div>
            
            <motion.div
              className="position-absolute"
              style={{ bottom: '10%', right: '10%', opacity: 0.1 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Star size={80} color="white" />
            </motion.div>

            <div className="position-relative" style={{ zIndex: 1 }}>
              <h3 className="display-6 fw-bold text-white mb-3">
                Get 10% Off Your First Order!
              </h3>
              <p className="text-white opacity-75 mb-4 fs-5">
                Subscribe to our newsletter for exclusive deals and authentic recipes
              </p>
              
              <Row className="justify-content-center">
                <Col md={6}>
                  <div className="input-group input-group-lg">
                    <input 
                      type="email" 
                      className="form-control" 
                      placeholder="Enter your email"
                      style={{ borderRadius: '50px 0 0 50px' }}
                    />
                    <motion.button 
                      className="btn btn-primary"
                      style={{ borderRadius: '0 50px 50px 0' }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Subscribe
                    </motion.button>
                  </div>
                  <small className="text-white opacity-75 d-block mt-2">
                    No spam, unsubscribe anytime
                  </small>
                </Col>
              </Row>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta-section py-5 text-white position-relative">
        <Container className="py-5 text-center position-relative" style={{ zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="display-4 fw-bold mb-4">
              Ready to Experience Authentic African Flavors?
            </h2>
            <p className="lead mb-5 opacity-75 fs-4">
              Join thousands of satisfied customers who trust us for quality African foods
            </p>
            
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button 
                  as={Link} 
                  to="/shop" 
                  variant="light"
                  size="lg"
                  className="px-5 py-3 fw-bold"
                >
                  Start Shopping <ArrowRight className="ms-2" size={20} />
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button 
                  as={Link} 
                  to="/contact" 
                  variant="outline-light"
                  size="lg"
                  className="px-5 py-3 fw-bold"
                  style={{ borderWidth: '2px' }}
                >
                  Contact Us
                </Button>
              </motion.div>
            </div>

            {/* Trust badges */}
            <div className="d-flex gap-5 justify-content-center mt-5 flex-wrap">
              <motion.div
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <Award size={40} className="mb-2" />
                <div className="fw-semibold">Premium Quality</div>
              </motion.div>
              <motion.div
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <Truck size={40} className="mb-2" />
                <div className="fw-semibold">Fast Shipping</div>
              </motion.div>
              <motion.div
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <Star size={40} className="mb-2" />
                <div className="fw-semibold">5-Star Rated</div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}

export default Home;