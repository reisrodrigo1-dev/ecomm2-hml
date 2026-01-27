import React from 'react';
import { Star } from 'lucide-react';

interface Testimonial {
  id: string;
  text: string;
  author: string;
  course: string;
  rating: number;
}

const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      text: 'Foi a melhor metodologia que me rendeu resultados até agora. A maneira ativa de estudo é bem estruturada e muito eficaz.',
      author: 'Aluno MeuCurso',
      course: 'MeuCurso',
      rating: 5
    },
    {
      id: '2',
      text: 'O curso foi simplesmente incrível! Os professores são excepcionais, dominam os conteúdos com maestria.',
      author: 'Aluno MeuCurso',
      course: 'MeuCurso',
      rating: 5
    },
    {
      id: '3',
      text: 'O preparatório oferece um cronograma ideal pra quem tem a vida corrida e não possui muito tempo.',
      author: 'Aluno MeuCurso',
      course: 'MeuCurso',
      rating: 5
    },
    {
      id: '4',
      text: 'A metodologia mais perfeita que já tive em contato. Aprendi muito mais que em todo conteúdo da faculdade.',
      author: 'Aluno MeuCurso',
      course: 'MeuCurso',
      rating: 5
    },
    {
      id: '5',
      text: 'Senti muito acolhido pela forma como os professores guiam os seus ensinamentos. Aprendi de forma muito didática e leve.',
      author: 'Aluno MeuCurso',
      course: 'MeuCurso',
      rating: 5
    }
  ];

  // Dividir em duas linhas
  const firstRowTestimonials = testimonials.slice(0, 3);
  const secondRowTestimonials = testimonials.slice(3);
  
  // Duplicar arrays para criar efeito infinito suave
  const duplicatedFirstRow = [...firstRowTestimonials, ...firstRowTestimonials];
  const duplicatedSecondRow = [...secondRowTestimonials, ...secondRowTestimonials];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">O que os alunos falam</h2>
        <p className="text-lg text-red-600 font-semibold mb-12">do MeuCurso?</p>
        
        {/* Testimonials Carousel - 2 Lines */}
        <style>{`
          @keyframes scrollRight {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          
          @keyframes scrollLeft {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0);
            }
          }
          
          .testimonials-container-right {
            animation: scrollRight 40s linear infinite;
          }
          
          .testimonials-container-left {
            animation: scrollLeft 40s linear infinite;
          }
          
          .testimonials-container-right:hover,
          .testimonials-container-left:hover {
            animation-play-state: paused;
          }
        `}</style>
        
        {/* First Row - Moving Right */}
        <div className="overflow-hidden mb-6">
          <div className="testimonials-container-right flex gap-6">
            {duplicatedFirstRow.map((testimonial, index) => (
              <div
                key={`first-${testimonial.id}-${index}`}
                className="flex-shrink-0 w-96 bg-white rounded-lg p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-slate-700 text-sm mb-4 line-clamp-3">
                  {testimonial.text}
                </p>

                {/* Author */}
                <p className="text-xs text-slate-600">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row - Moving Left */}
        <div className="overflow-hidden">
          <div className="testimonials-container-left flex gap-6">
            {duplicatedSecondRow.map((testimonial, index) => (
              <div
                key={`second-${testimonial.id}-${index}`}
                className="flex-shrink-0 w-96 bg-white rounded-lg p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-600 text-red-600" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-slate-700 text-sm mb-4 line-clamp-3">
                  {testimonial.text}
                </p>

                {/* Author */}
                <p className="text-xs text-slate-600">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;