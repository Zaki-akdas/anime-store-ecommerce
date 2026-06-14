import { Ruler, Shirt, Info } from 'lucide-react';

const SizeGuide = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Size Guide
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Find the perfect fit for your anime apparel
          </p>
        </div>

        {/* Apparel Size Chart */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <Shirt className="w-6 h-6 text-accent-600" />
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                T-Shirts & Hoodies
              </h2>
            </div>
            
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <th className="text-left py-3 text-neutral-900 dark:text-white font-semibold">Size</th>
                    <th className="text-left py-3 text-neutral-900 dark:text-white font-semibold">Chest (inches)</th>
                    <th className="text-left py-3 text-neutral-900 dark:text-white font-semibold">Length (inches)</th>
                    <th className="text-left py-3 text-neutral-900 dark:text-white font-semibold">Shoulder (inches)</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-700 dark:text-neutral-300">
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="py-3 font-medium">XS</td>
                    <td className="py-3">31-34</td>
                    <td className="py-3">26</td>
                    <td className="py-3">15.5</td>
                  </tr>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="py-3 font-medium">S</td>
                    <td className="py-3">34-37</td>
                    <td className="py-3">27</td>
                    <td className="py-3">16.5</td>
                  </tr>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="py-3 font-medium">M</td>
                    <td className="py-3">37-40</td>
                    <td className="py-3">28</td>
                    <td className="py-3">17.5</td>
                  </tr>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="py-3 font-medium">L</td>
                    <td className="py-3">40-43</td>
                    <td className="py-3">29</td>
                    <td className="py-3">18.5</td>
                  </tr>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="py-3 font-medium">XL</td>
                    <td className="py-3">43-46</td>
                    <td className="py-3">30</td>
                    <td className="py-3">19.5</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium">XXL</td>
                    <td className="py-3">46-49</td>
                    <td className="py-3">31</td>
                    <td className="py-3">20.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <div className="flex items-center space-x-3 mb-6">
              <Ruler className="w-6 h-6 text-accent-600" />
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                How to Measure
              </h2>
            </div>
            
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
                <p><strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.</p>
                <p><strong>Length:</strong> Measure from the highest point of the shoulder to the bottom hem.</p>
                <p><strong>Shoulder:</strong> Measure from one shoulder point to the other across the back.</p>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center space-x-3 mb-6">
              <Info className="w-6 h-6 text-accent-600" />
              <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                Sizing Tips
              </h2>
            </div>
            
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
                <ul className="list-disc list-inside space-y-2">
                  <li>All measurements are in inches</li>
                  <li>For a looser fit, consider sizing up</li>
                  <li>Japanese sizes tend to run smaller than US sizes</li>
                  <li>Check individual product descriptions for specific sizing notes</li>
                  <li>Contact us if you need help choosing the right size</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SizeGuide;
