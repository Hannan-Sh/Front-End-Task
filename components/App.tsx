import React, { useState } from 'react';
import { 
  HelpCircle, 
  Calendar, 
  Grid3X3, 
  Flag, 
  User, 
  Home,
  Plus,
  Minus 
} from 'lucide-react';

function App() {
  const [activeItem, setActiveItem] = useState<number>(0);

  const faqItems = [
    {
      id: 0,
      icon: HelpCircle,
      question: "Why is Webflow the best nocode tool?",
      answer: "Webflow stands out as the leading no-code platform by giving users complete creative control over their websites without relying on developers.",
      isActive: true
    },
    {
      id: 1,
      icon: Calendar,
      question: "When did Webflow was founded?",
      answer: "",
      isActive: false
    },
    {
      id: 2,
      icon: Grid3X3,
      question: "Is NoCode the future of the web?",
      answer: "",
      isActive: false
    },
    {
      id: 3,
      icon: Flag,
      question: "How to launch a Webflow website?",
      answer: "",
      isActive: false
    },
    {
      id: 4,
      icon: User,
      question: "Who founded BRIX Templates?",
      answer: "",
      isActive: false
    },
    {
      id: 5,
      icon: Home,
      question: "Who are the Webflow founders?",
      answer: "",
      isActive: false
    }
  ];

  const toggleItem = (id: number) => {
    setActiveItem(activeItem === id ? -1 : id);
  };

  return (
    <div className="h-auto bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {faqItems.map((item, index) => {
            const IconComponent = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <div
                key={item.id}
                className={`rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-br from-blue-400 to-blue-500 text-white' 
                    : 'bg-white hover:bg-gray-50'
                }`}
                onClick={() => toggleItem(item.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-lg ${
                      isActive 
                        ? 'bg-white/20' 
                        : 'bg-blue-100'
                    }`}>
                      <IconComponent 
                        size={20} 
                        className={isActive ? 'text-white' : 'text-blue-500'} 
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold text-lg ${
                        isActive ? 'text-white' : 'text-gray-800'
                      }`}>
                        {item.question}
                      </h3>
                      {isActive && item.answer && (
                        <p className="mt-3 text-white/90 leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    className={`p-2 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-white/20 text-white hover:bg-white/30' 
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {isActive ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;