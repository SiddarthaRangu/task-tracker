function InsightsPanel({ insights }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 sticky top-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Smart Insights</h2>
      
      {!insights ? (
        <div className="text-gray-500 text-sm">
          Loading insights...
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p 
              className="text-gray-700 text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: insights.summary }}
            />
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Statistics
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Total Open Tasks</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {insights.stats.totalOpen}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-sm">Due in 3 Days</span>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {insights.stats.dueSoon}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InsightsPanel;