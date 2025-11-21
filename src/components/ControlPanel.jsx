import React from 'react';

const ControlPanel = ({ activeChart, setActiveChart, threshold, setThreshold }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Chart Type</h3>
          
          <div className="flex gap-2 flex-wrap">
            {['Bar Chart', 'Line Chart', 'Pie Chart'].map((type) => {
              const isActive = activeChart === type;
              
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveChart(type)}
                  className={`
                    px-4 py-2 rounded-lg font-normal transition-all duration-200 
                    focus:outline-none focus:ring-2 focus:ring-offset-2
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'bg-transparent border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                    }
                  `}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full lg:w-auto">
          <h3 className="font-semibold text-gray-700 mb-3">Filters</h3>
          <div className="w-full lg:w-80">
            <label htmlFor="threshold" className="block text-sm font-normal text-gray-700 mb-2">
              Sales Threshold Filter
            </label>
            <input
              type="number"
              id="threshold"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="0"
            />
            <p className="mt-2 text-sm text-gray-500">Showing sales above: ${threshold || 0}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ControlPanel;