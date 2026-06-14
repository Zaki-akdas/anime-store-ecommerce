const About = () => {
  return (
    <div className="min-h-screen pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">About AnimeStore</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Your ultimate destination for authentic anime merchandise and collectibles.
          </p>
          
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
              <p>
                Founded by passionate anime fans, AnimeStore was created to bridge the gap between 
                anime enthusiasts and authentic Japanese merchandise. We understand the joy of 
                owning a piece of your favorite series, and we're dedicated to bringing you the 
                highest quality products at competitive prices.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">What We Offer</h2>
              <ul>
                <li>Premium anime figures from renowned manufacturers</li>
                <li>Latest manga volumes and light novels</li>
                <li>Authentic apparel and accessories</li>
                <li>Limited edition collectibles</li>
                <li>Gaming merchandise and accessories</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p>
                To connect anime fans worldwide with the products they love, while ensuring 
                authenticity, quality, and exceptional customer service. We believe every fan 
                deserves access to genuine merchandise that celebrates their passion for anime culture.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
