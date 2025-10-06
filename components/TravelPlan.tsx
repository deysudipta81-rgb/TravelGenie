
import React from 'react';
import { TravelPlanData, TravelOption } from '../types';

const TravelPlan: React.FC<{ data: TravelPlanData }> = ({ data }) => {
  const getOptionAccentColor = (title: TravelOption['title']) => {
    switch (title) {
      case 'Budget':
        return 'border-t-green-500';
      case 'Balanced':
        return 'border-t-blue-500';
      case 'Comfort':
        return 'border-t-purple-500';
      default:
        return 'border-t-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-r-lg">
        <p className="font-semibold">Planning based on your request:</p>
        <p>{data.confirmation}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {data.options.map((option, index) => (
          <div key={index} className={`bg-white rounded-lg shadow-lg overflow-hidden border-t-8 ${getOptionAccentColor(option.title)}`}>
            <div className="p-6">
              <h2 className={`text-2xl font-bold ${
                option.title === 'Budget' ? 'text-green-600' :
                option.title === 'Balanced' ? 'text-blue-600' : 'text-purple-600'
              }`}>{option.title}</h2>
              <p className="text-slate-600 mt-1 italic">{option.summary}</p>
              
              <div className="mt-4 bg-slate-50 p-3 rounded-lg">
                  <p className="text-lg font-bold text-slate-800">{option.totalCost}</p>
                  <p className="text-sm text-slate-500">{option.perPersonPerDayCost}</p>
              </div>
            </div>

            <div className="px-6 pb-6 space-y-4 text-slate-700">
              <div>
                <h3 className="font-semibold text-slate-800">Travel & Arrival</h3>
                <p className="text-sm">{option.travelPlan}</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-slate-800">Sample Itinerary</h3>
                <div className="space-y-2 mt-1 text-sm">
                    {option.itinerary.map(day => (
                        <div key={day.day} className="p-2 border-l-2 border-slate-200">
                            <strong>Day {day.day}:</strong>
                            <ul className="list-disc list-inside ml-2 text-slate-600">
                                <li><strong>Morning:</strong> {day.morning}</li>
                                <li><strong>Afternoon:</strong> {day.afternoon}</li>
                                <li><strong>Evening:</strong> {day.evening}</li>
                            </ul>
                        </div>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">Accommodation: {option.accommodation.type}</h3>
                <div className="text-sm">
                  <p><strong>Pros:</strong> {option.accommodation.pros.join(', ')}</p>
                  <p><strong>Cons:</strong> {option.accommodation.cons.join(', ')}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">Local Transport</h3>
                <p className="text-sm">{option.localTransport}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">Checklists</h3>
                <ul className="list-disc list-inside text-sm text-slate-600">
                    {option.packingList.map((item, i) => <li key={`pack-${i}`}>{item}</li>)}
                    {option.medicalChecklist.map((item, i) => <li key={`med-${i}`}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelPlan;
