import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Experience from '../components/Experience';
import { experience, education } from '../data/portfolio';

describe('Experience', () => {
  beforeEach(() => render(<Experience />));

  it('renders the section heading', () => {
    expect(screen.getByRole('heading', { name: 'Work History' })).toBeInTheDocument();
  });

  it('renders every job role', () => {
    experience.forEach(job => {
      expect(screen.getByText(job.role)).toBeInTheDocument();
    });
  });

  it('renders every company name', () => {
    experience.forEach(job => {
      expect(screen.getAllByText(job.company).length).toBeGreaterThan(0);
    });
  });

  it('renders every date range', () => {
    experience.forEach(job => {
      expect(screen.getByText(job.dates)).toBeInTheDocument();
    });
  });

  it('renders all bullets for each job', () => {
    experience.forEach(job => {
      job.bullets.forEach(bullet => {
        // getAllByText handles duplicate placeholder bullets across jobs
        expect(screen.getAllByText(bullet).length).toBeGreaterThan(0);
      });
    });
  });

  it('renders all tags for each job', () => {
    experience.forEach(job => {
      job.tags.forEach(tag => {
        expect(screen.getAllByText(tag).length).toBeGreaterThan(0);
      });
    });
  });

  it('numbers each role 01, 02, 03 down the timeline', () => {
    const nums = [...document.querySelectorAll('.tl-num')].map(n => n.textContent);
    expect(nums).toEqual(experience.map((_, i) => String(i + 1).padStart(2, '0')));
  });

  it('marks only the current role as current', () => {
    const nums = document.querySelectorAll('.tl-num');
    experience.forEach((job, i) => {
      if (job.current) expect(nums[i]).toHaveClass('tl-num--current');
      else expect(nums[i]).not.toHaveClass('tl-num--current');
    });
  });

  it('renders each education entry with institution, dates and grade', () => {
    expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
    education.forEach(e => {
      expect(screen.getByText(e.degree)).toBeInTheDocument();
      expect(screen.getByText(new RegExp(e.institution))).toBeInTheDocument();
      expect(screen.getByText(e.dates)).toBeInTheDocument();
      if (e.grade) expect(screen.getByText(new RegExp(e.grade.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')))).toBeInTheDocument();
    });
  });
});
