import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FITNESS_PROGRAMS } from '../../constants/programs';

const CATEGORIES = ['All', 'Barbell & Power', 'Fat Loss & Conditioning', 'Hypertrophy', 'Athletic Movement', 'Endurance & Engine', '1-on-1 Coaching'];

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? FITNESS_PROGRAMS
      : FITNESS_PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
          FITNESS PROGRAMS
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary mb-4">
          Structured Tracks for Every Goal
        </h1>
        <p className="text-body-lg text-on-surface-variant">
          Explore our six core training disciplines. Select any program to view session format,
          schedule, and equipment highlights.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-10" role="group" aria-label="Filter programs by category">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-label-md border transition-colors ${
                active
                  ? 'bg-primary-container text-on-primary-fixed border-primary-container'
                  : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Programs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((program) => (
          <Link
            key={program.slug}
            to={`/programs/${program.slug}`}
            className="group bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary-container transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-surface-container-high">
              <img
                src={program.image}
                alt={program.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-label-sm text-primary-container uppercase tracking-wider">
                    {program.category}
                  </span>
                  <span className="text-label-sm text-on-surface-variant">{program.level}</span>
                </div>
                <h2 className="font-display text-headline-sm text-primary mb-2">
                  {program.title}
                </h2>
                <p className="text-body-md text-on-surface-variant">{program.shortDescription}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-outline-variant flex items-center justify-between text-label-md">
                <span className="text-on-surface-variant">{program.duration}</span>
                <span className="text-primary-container inline-flex items-center gap-1">
                  View Program
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
