import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, ArrowUp } from 'lucide-react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' }
  ];

  return (
    <>
      <footer className="footer py-5 mt-5 position-relative">
        <Container>
          <Row className="g-4">
            {/* About Section */}
            <Col md={6} lg={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h5 className="text-primary-orange mb-3 fw-bold">Kems African Foods</h5>
                <p className="text-white-50">
                  Bringing authentic African flavors to your doorstep. 
                  Quality products from across the continent.
                </p>
                <div className="d-flex gap-3 mt-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon text-white"
                      whileHover={{ y: -5, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </Col>

            {/* Quick Links */}
            <Col md={6} lg={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h6 className="text-white mb-3 fw-bold">Quick Links</h6>
                <ul className="list-unstyled">
                  {['Shop', 'About Us', 'Contact', 'FAQ'].map((item) => (
                    <li key={item} className="mb-2">
                      <Link to={`/${item.toLowerCase().replace(' ', '-')}`}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Col>

            {/* Customer Service */}
            <Col md={6} lg={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h6 className="text-white mb-3 fw-bold">Customer Service</h6>
                <ul className="list-unstyled">
                  {['Shipping Info', 'Returns', 'Privacy Policy', 'Terms & Conditions'].map((item) => (
                    <li key={item} className="mb-2">
                      <Link to={`/${item.toLowerCase().replace(/ & | /g, '-')}`}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Col>

            {/* Contact */}
            <Col md={6} lg={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h6 className="text-white mb-3 fw-bold">Contact Us</h6>
                <motion.div 
                  className="d-flex align-items-center gap-2 mb-2 text-white-50"
                  whileHover={{ x: 5, color: '#E87121' }}
                >
                  <Phone size={16} />
                  <span>+1 (234) 567-8900</span>
                </motion.div>
                <motion.div 
                  className="d-flex align-items-center gap-2 text-white-50"
                  whileHover={{ x: 5, color: '#E87121' }}
                >
                  <Mail size={16} />
                  <span>info@kemsafricanfoods.com</span>
                </motion.div>
              </motion.div>
            </Col>
          </Row>

          {/* Bottom Bar */}
          <Row className="mt-4 pt-4 border-top border-secondary">
            <Col className="text-center text-white-50 small">
              <motion.p 
                className="mb-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                &copy; {currentYear} Kems African Foods. All rights reserved.
              </motion.p>
              <motion.p 
                className="mb-0"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Built with ❤️ by AIF Digital Solutions
              </motion.p>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>
    </>
  );
}

export default Footer;