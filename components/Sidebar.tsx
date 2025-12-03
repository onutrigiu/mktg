import React, { useState } from 'react';
import { SectionData } from '../types';

interface SidebarProps {
  isOpen: boolean;
  activeSectionId: string;
  onSelectSection: (id: string) => void;
  bookSections: SectionData[];
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  activeSectionId, 
  onSelectSection, 
  bookSections 
}) => {
  const [isBookMenuOpen, setIsBookMenuOpen] = useState(true);

  const navClass = (id: string) => `
    flex items-center gap-3 px-4 py-3 rounded-full cursor-pointer transition-all duration-200 font-medium
    ${activeSectionId === id 
      ? 'bg-primary-bg text-primary' 
      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
    }
  `;

  return (
    <div className={`
      fixed top-0 left-0 h-full w-[300px] bg-[#f1f3f4] dark:bg-[#202124] p-3 z-50 transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="h-full bg-card-light dark:bg-card-dark rounded-2xl shadow-lg border border-gray-200 dark:border-gray-600 flex flex-col overflow-hidden">
        
        {/* Sidebar Header */}
        <div className="p-5 border-b border-gray-200 dark:border-gray-600">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Menu de Estudo</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Marketing da Nutrição</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-1">
          
          <div onClick={() => onSelectSection('ae2')} className={navClass('ae2')}>
            <span>📚</span>
            <span>Atividade 2 (AE2)</span>
          </div>

          <div onClick={() => onSelectSection('ae3')} className={navClass('ae3')}>
            <span>📚</span>
            <span>Atividade 3 (AE3)</span>
          </div>

          {/* Collapsible Book Menu */}
          <div>
            <div 
              onClick={() => setIsBookMenuOpen(!isBookMenuOpen)}
              className="flex items-center justify-between px-4 py-3 rounded-full cursor-pointer text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium"
            >
              <div className="flex items-center gap-3">
                <span>📖</span>
                <span>Questões (Livro)</span>
              </div>
              <span className={`transform transition-transform duration-300 ${isBookMenuOpen ? 'rotate-180' : ''}`}>▼</span>
            </div>

            <div className={`overflow-hidden transition-all duration-300 ${isBookMenuOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
              <div className="pl-4 space-y-1 mt-1">
                {bookSections.map((section) => (
                  <div 
                    key={section.id}
                    onClick={() => onSelectSection(section.id)}
                    className={`
                      px-4 py-2 rounded-full cursor-pointer text-sm transition-colors block truncate
                      ${activeSectionId === section.id 
                        ? 'text-primary bg-blue-50 dark:bg-blue-900/30 font-medium' 
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                      }
                    `}
                    title={section.title}
                  >
                    {section.title}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </nav>
      </div>
    </div>
  );
};

export default Sidebar;