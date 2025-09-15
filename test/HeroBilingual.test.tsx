import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useTranslation } from 'next-i18next';
import HeroBilingual from '../src/components/HeroBilingual';

// Mock next-i18next
jest.mock('next-i18next', () => ({
  useTranslation: jest.fn(),
}));

// Mock next/image with proper prop handling
jest.mock('next/image', () => {
  return function MockedImage({ alt, src, priority, fill, ...props }: any) {
    const imgProps = { ...props };
    if (priority) imgProps['data-priority'] = 'true';
    if (fill) imgProps['data-fill'] = 'true';
    return <img alt={alt} src={src} {...imgProps} />;
  };
});

// Mock next/link
jest.mock('next/link', () => {
  return function MockedLink({ children, href, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

const mockUseTranslation = useTranslation as jest.MockedFunction<typeof useTranslation>;

describe('HeroBilingual', () => {
  beforeEach(() => {
    mockUseTranslation.mockReturnValue({
      t: (key: string, fallback?: string) => fallback || key,
      i18n: {
        language: 'en',
        changeLanguage: jest.fn(),
      },
    } as any);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<HeroBilingual />);
  });

  it('renders with Chinese language', () => {
    mockUseTranslation.mockReturnValue({
      t: (key: string, fallback?: string) => fallback || key,
      i18n: {
        language: 'zh',
        changeLanguage: jest.fn(),
      },
    } as any);

    render(<HeroBilingual />);
  });

  it('renders with German language', () => {
    mockUseTranslation.mockReturnValue({
      t: (key: string, fallback?: string) => fallback || key,
      i18n: {
        language: 'de',
        changeLanguage: jest.fn(),
      },
    } as any);

    render(<HeroBilingual />);
  });

  it('renders logo with proper alt text', () => {
    render(<HeroBilingual />);
    const logo = screen.getByAltText('Gensiyo');
    expect(logo).toBeInTheDocument();
  });

  it('renders display mode selector', () => {
    render(<HeroBilingual />);
    const selector = screen.getByDisplayValue('Auto (follow locale)');
    expect(selector).toBeInTheDocument();
  });

  it('changes mode when selector changes', () => {
    render(<HeroBilingual />);
    const selector = screen.getByDisplayValue('Auto (follow locale)');
    
    // Change to dual mode - this should cover the onChange handler (line 43)
    fireEvent.change(selector, { target: { value: 'dual' } });
    expect(selector).toHaveValue('dual');
  });

  it('changes mode to Chinese', () => {
    render(<HeroBilingual />);
    const selector = screen.getByDisplayValue('Auto (follow locale)');
    
    fireEvent.change(selector, { target: { value: 'zh' } });
    expect(selector).toHaveValue('zh');
  });

  it('changes mode to German', () => {
    render(<HeroBilingual />);
    const selector = screen.getByDisplayValue('Auto (follow locale)');
    
    fireEvent.change(selector, { target: { value: 'de' } });
    expect(selector).toHaveValue('de');
  });

  it('renders CTA buttons', () => {
    render(<HeroBilingual />);
    const primaryCTA = screen.getByText('开始探索 / Start Exploring');
    const secondaryCTA = screen.getByText('了解 Mirror');
    
    expect(primaryCTA).toBeInTheDocument();
    expect(secondaryCTA).toBeInTheDocument();
  });

  it('handles undefined i18n language gracefully', () => {
    mockUseTranslation.mockReturnValue({
      t: (key: string, fallback?: string) => fallback || key,
      i18n: {
        language: undefined,
        changeLanguage: jest.fn(),
      },
    } as any);

    render(<HeroBilingual />);
    // Should default to 'zh' when language is undefined
  });
});
