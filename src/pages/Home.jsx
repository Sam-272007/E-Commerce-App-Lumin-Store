import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';

const Home = () => {
  const { products, loading } = useProducts();
  const featured = products.slice(0, 4);
  const heroProducts = products.slice(4, 7);

  if (loading) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-3xl font-bold animate-pulse text-crayon-dark">Loading products...</div>;

  return (
    <div className="space-y-16">
      <section className="pt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="paper-card overflow-hidden bg-crayon-peach bg-opacity-20 relative">
            {/* Doodle overlays */}
            <div className="absolute top-4 left-4 text-4xl hidden md:block animate-wiggle">🌈</div>
            <div className="absolute bottom-10 left-1/4 text-3xl hidden md:block animate-bounce-soft">⭐</div>
            <div className="absolute top-20 right-10 text-4xl hidden md:block">💖</div>
            
            {heroProducts.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop
                className="pb-10"
              >
                {heroProducts.map(product => (
                  <SwiperSlide key={product.id}>
                    <div className="h-[45vh] grid md:grid-cols-2 items-center px-4 md:px-8">
                      <div className="z-10 pl-4 md:pl-12 flex flex-col justify-center h-full">
                        <p className="text-sm font-bold text-crayon-border mb-2 uppercase tracking-widest">Featured Pick</p>
                        <h1 className="text-3xl md:text-5xl font-bold text-crayon-dark mb-4 leading-tight line-clamp-3">{product.title}</h1>
                        <div>
                          <Link to={`/products/${product.id}`} className="btn bg-crayon-dark text-white hover:bg-crayon-red hover:shadow-paper text-lg px-8 py-2 mt-2 border-0">
                            Shop Now
                          </Link>
                        </div>
                      </div>
                      <div className="flex justify-center items-center h-full z-10 relative">
                        <div className="absolute inset-0 bg-white rounded-full scale-[0.5] md:scale-75 shadow-paper origin-center mx-auto my-auto max-w-sm max-h-sm hidden md:block"></div>
                        <img src={product.image} alt={product.title} className="h-40 md:h-64 object-contain relative z-10 drop-shadow-xl hover:rotate-3 hover:scale-105 transition duration-500" />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
               <div className="py-32 text-center">
                 <h1 className="text-5xl font-bold">Welcome to LuminStore</h1>
               </div>
            )}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-8 relative">
            <h2 className="text-4xl font-bold text-crayon-dark relative z-10">
              Fresh Picks
              <span className="absolute -bottom-2 left-0 w-full h-4 bg-crayon-green opacity-30 -z-10 -rotate-1"></span>
            </h2>
            <Link to="/products" className="text-xl font-bold text-crayon-blue hover:text-crayon-red hover:animate-wiggle underline decoration-wavy underline-offset-4">See All</Link>
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>
    </div>
  );
};

export default Home;
