import React, { useState } from 'react';
import { X, Plus, Search, Filter, ChevronDown, Star, Mail, Phone, MessageSquare, User as UserIcon } from 'lucide-react';

interface Lead {
  id: string;
  title: string;
  value: number;
  company: string;
  tags: string[];
  rating: number;
  hasEmail?: boolean;
  hasPhone?: boolean;
  hasMessage?: boolean;
  stage: 'new' | 'qualified' | 'proposition' | 'won';
  avatar: string;
}

export  function Pipeline() {
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: '1',
      title: 'Office Design Project',
      value: 24000,
      company: 'Deco Addict',
      tags: ['Design'],
      rating: 2,
      hasEmail: true,
      stage: 'new',
      avatar: '👤'
    },
    {
      id: '2',
      title: 'Quote for 150 carpets',
      value: 40000,
      company: '',
      tags: ['Product'],
      rating: 1,
      hasMessage: true,
      stage: 'new',
      avatar: '👤'
    },
    {
      id: '3',
      title: 'Interest in your products',
      value: 2000,
      company: 'The Jackson Group',
      tags: ['Product', 'Information'],
      rating: 2,
      hasEmail: true,
      stage: 'qualified',
      avatar: '👤'
    },
    {
      id: '4',
      title: 'DeltaPC: 10 Computer De',
      value: 35000,
      company: 'Ready Mat',
      tags: ['Information', 'Training'],
      rating: 1,
      hasPhone: true,
      stage: 'qualified',
      avatar: '👤'
    },
    {
      id: '5',
      title: 'Need 20 Desks',
      value: 60000,
      company: '',
      tags: ['Product', 'Consulting'],
      rating: 0,
      hasEmail: true,
      stage: 'qualified',
      avatar: '👤'
    },
    {
      id: '6',
      title: 'Open Space Design',
      value: 11000,
      company: 'Deco Addict',
      tags: ['Design'],
      rating: 2,
      hasMessage: true,
      stage: 'proposition',
      avatar: '👤'
    },
    {
      id: '7',
      title: 'Office Design and Architecture',
      value: 9000,
      company: 'Ready Mat',
      tags: ['Design', 'Consulting'],
      rating: 2,
      hasPhone: true,
      stage: 'proposition',
      avatar: '👤'
    },
    {
      id: '8',
      title: '5 VP Chairs',
      value: 5600,
      company: 'Azure Interior, Colleen Diaz',
      tags: ['Product'],
      rating: 1,
      hasEmail: true,
      stage: 'proposition',
      avatar: '👤'
    },
    {
      id: '9',
      title: 'Customizable Desk',
      value: 15000,
      company: 'Azure Interior',
      tags: ['Product'],
      rating: 1,
      hasEmail: true,
      stage: 'proposition',
      avatar: '👤'
    },
    {
      id: '10',
      title: 'Distributor Contra',
      value: 19800,
      company: 'Gemini Furniture',
      tags: ['Information', 'Other'],
      rating: 2,
      hasPhone: true,
      stage: 'won',
      avatar: '👤'
    },
    {
      id: '11',
      title: 'Access to Online C',
      value: 2000,
      company: 'Lumber Inc',
      tags: ['Services'],
      rating: 1,
      hasEmail: true,
      stage: 'won',
      avatar: '👤'
    }
  ]);

  const [draggedLead, setDraggedLead] = useState<Lead | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const stages = [
    { id: 'new', name: 'New', color: 'border-l-4 border-l-green-500' },
    { id: 'qualified', name: 'Qualified', color: 'border-l-4 border-l-yellow-500' },
    { id: 'proposition', name: 'Proposition', color: 'border-l-4 border-l-orange-500' },
    { id: 'won', name: 'Won', color: 'border-l-4 border-l-green-600' }
  ];

  const getLeadsByStage = (stage: string) => {
    return leads.filter(lead => lead.stage === stage);
  };

  const getTotalValue = (stage: string) => {
    return getLeadsByStage(stage).reduce((sum, lead) => sum + lead.value, 0);
  };

  const handleDragStart = (e: React.DragEvent, lead: Lead) => {
    setDraggedLead(lead);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    if (draggedLead) {
      setLeads(leads.map(lead => 
        lead.id === draggedLead.id 
          ? { ...lead, stage: targetStage as any }
          : lead
      ));
      setDraggedLead(null);
    }
  };

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      'Design': 'bg-purple-200 text-purple-800',
      'Product': 'bg-red-200 text-red-800',
      'Information': 'bg-blue-200 text-blue-800',
      'Training': 'bg-orange-200 text-orange-800',
      'Consulting': 'bg-teal-200 text-teal-800',
      'Services': 'bg-yellow-200 text-yellow-800',
      'Other': 'bg-blue-300 text-blue-900'
    };
    return colors[tag] || 'bg-gray-200 text-gray-800';
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="bg-black rounded px-3 py-1.5">
                  <span className="text-white font-bold text-lg">BI</span>
                </div>
                <span className="text-lg font-semibold text-gray-700">BI</span>
              </div>
              
              <nav className="hidden md:flex space-x-6 text-sm">
                <button className="text-gray-600 hover:text-gray-900">Sales</button>
                <button className="text-gray-600 hover:text-gray-900">Reporting</button>
                <button className="text-gray-600 hover:text-gray-900">Configuration</button>
              </nav>
            </div>

            <div className="flex items-center space-x-3">
              <button className="p-1.5">
                <MessageSquare size={20} className="text-gray-600" />
              </button>
              <button className="relative p-1.5">
                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</div>
                <div className="w-5 h-5 bg-red-500 rounded-full"></div>
              </button>
              <div className="w-8 h-8 bg-purple-200 rounded flex items-center justify-center">
                <span className="text-sm">👤</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button className="bg-purple-600 text-white px-4 py-1.5 rounded text-sm font-medium flex items-center space-x-1">
                <span>New</span>
                <ChevronDown size={14} />
              </button>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <button className="text-purple-600 font-medium">Teams</button>
              <button className="text-gray-600">Opportunities</button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-white border border-gray-300 rounded px-3 py-1.5 space-x-2">
              <Search size={16} className="text-gray-400" />
              <span className="bg-purple-600 text-white px-2 py-0.5 rounded text-xs">Sales Team</span>
              <span className="text-gray-400 text-xs">Pre-Sales</span>
              <X size={14} className="text-gray-400" />
              <input type="text" placeholder="Search..." className="outline-none text-sm w-32" />
            </div>
            <button className="border border-gray-300 rounded px-2 py-1.5">
              <div className="flex space-x-1">
                <div className="w-3 h-3 bg-gray-400"></div>
                <div className="w-3 h-3 bg-gray-400"></div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Pipeline Board */}
      <div className="p-4">
        <div className="grid grid-cols-4 gap-3">
          {stages.map(stage => {
            const stageLeads = getLeadsByStage(stage.id);
            const totalValue = getTotalValue(stage.id);
            
            return (
              <div 
                key={stage.id}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
                className="bg-white rounded-lg overflow-hidden"
              >
                {/* Stage Header */}
                <div className="p-3 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm">{stage.name}</h3>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Plus size={18} />
                    </button>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          stage.id === 'new' ? 'bg-green-500' :
                          stage.id === 'qualified' ? 'bg-yellow-400 to-red-400' :
                          stage.id === 'proposition' ? 'bg-yellow-500 to-red-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: '45%' }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{stageLeads.length}</span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-700">
                      {totalValue.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Leads */}
                <div className="p-2 space-y-2 max-h-[calc(100vh-240px)] overflow-y-auto">
                  {stageLeads.map(lead => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lead)}
                      className={`bg-white border ${stage.color} rounded-lg p-3 cursor-move hover:shadow-md transition-shadow`}
                    >
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{lead.title}</h4>
                      <p className="text-xs font-semibold text-gray-700 mb-1">
                        $ {lead.value.toLocaleString()}.00
                      </p>
                      {lead.company && (
                        <p className="text-xs text-gray-600 mb-2">{lead.company}</p>
                      )}
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {lead.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-2 py-0.5 rounded ${getTagColor(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {renderStars(lead.rating)}
                          {lead.hasEmail && <Mail size={14} className="text-green-600" />}
                          {lead.hasPhone && <Phone size={14} className="text-green-600" />}
                          {lead.hasMessage && <MessageSquare size={14} className="text-gray-400" />}
                        </div>
                        <div className="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center text-xs">
                          {lead.avatar}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}