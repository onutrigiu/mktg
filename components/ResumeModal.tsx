import React from 'react';

interface ResumeModalProps {
  isVisible: boolean;
  onResume: () => void;
  onReset: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ isVisible, onResume, onReset }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-[#2d2e30] p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center border border-gray-200 dark:border-gray-600 transform transition-all scale-100">
        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Sessão Encontrada!</h4>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Deseja continuar de onde parou?</p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={onResume}
            className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
          >
            Sim, continuar
          </button>
          <button 
            onClick={onReset}
            className="w-full py-3 bg-incorrect hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
          >
            Não, começar de novo
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;