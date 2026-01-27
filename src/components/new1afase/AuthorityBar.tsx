import React from 'react';
import { Users, GraduationCap, Trophy } from 'lucide-react';

const AuthorityBar: React.FC = () => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <Users className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">+ 160 Mil Alunos</h3>
          <p className="text-slate-600">Já estudaram em nossa plataforma</p>
        </div>
        <div className="text-center">
          <GraduationCap className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">+ 50 Professores</h3>
          <p className="text-slate-600">Renomados e atuantes no Direito</p>
        </div>
        <div className="text-center">
          <Trophy className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">83% de Aprovação</h3>
          <p className="text-slate-600">No último exame da OAB</p>
        </div>
      </div>
    </section>
  );
};

export default AuthorityBar;