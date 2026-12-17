import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@hcaptcha/react-hcaptcha', async () => {
  const ReactMod = await import('react');
  const MockHCaptcha = ReactMod.forwardRef<
    { resetCaptcha: () => void },
    {
      sitekey: string;
      theme?: 'light' | 'dark';
      onVerify?: (token: string) => void;
      onExpire?: () => void;
      onLoad?: () => void;
    }
  >((props, ref) => {
    ReactMod.useImperativeHandle(ref, () => ({
      resetCaptcha: () => {
        props.onExpire?.();
      },
    }));

    ReactMod.useEffect(() => {
      props.onLoad?.();
    }, [props]);

    return (
      <div
        data-testid="mock-hcaptcha"
        data-sitekey={props.sitekey}
        data-theme={props.theme}
      >
        <button
          type="button"
          onClick={() => props.onVerify?.('verified-test-hcaptcha-token')}
        >
          Verify Test hCaptcha
        </button>
      </div>
    );
  });
  return { default: MockHCaptcha };
});

import App from '../App';
import {
  CLIENT_BRANDS,
  CONTACT_INFO,
  OFFICE_INFO,
  SOCIAL_LINKS,
  TESTIMONIAL_SLOTS,
} from '../data/agencyData';

function setupMatchMedia(prefersReducedMotion: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        query === '(prefers-reduced-motion: reduce)'
          ? prefersReducedMotion
          : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('AB GLOBAL Website — Diagnostics, Security, Responsiveness & Validations', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    setupMatchMedia(false);

    class MockIntersectionObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    class MockResizeObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('ResizeObserver', MockResizeObserver);
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('emits ZERO Reduced Motion warnings or errors even when OS prefers-reduced-motion is enabled', () => {
    setupMatchMedia(true);
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);

    const warnings = warnSpy.mock.calls.map((args) => args.join(' '));
    const errors = errorSpy.mock.calls.map((args) => args.join(' '));

    expect(
      warnings.some(
        (msg) =>
          msg.includes('reduced-motion-disabled') ||
          msg.includes('Reduced Motion enabled')
      )
    ).toBe(false);
    expect(errors).toEqual([]);
  });

  it('renders cleanly with reduced motion disabled and pins the sticky header with working theme & mobile nav', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { container } = render(<App />);

    const header = container.querySelector('header.main-header');
    expect(header).not.toBeNull();
    expect(header?.className).toContain('sticky');
    expect(header?.className).toContain('top-0');

    const themeButton = screen.getByRole('button', {
      name: /switch to dark mode/i,
    });
    fireEvent.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('ab-global-theme')).toBe('dark');

    const menuButton = screen.getByRole('button', {
      name: /toggle navigation menu/i,
    });
    fireEvent.click(menuButton);
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    expect(warnSpy.mock.calls.length).toBe(0);
    expect(errorSpy.mock.calls.length).toBe(0);
  });

  it('displays all 10 client brands with readable light-mode contrast styling', () => {
    render(<App />);

    expect(
      screen.getByText('Trusted leading brand in Jaipur')
    ).toBeTruthy();

    const clientsHeading = screen.getByRole('heading', {
      name: 'Building Brands. Creating Connections.',
    });
    const clientsSection = clientsHeading.closest('section');
    expect(clientsSection).not.toBeNull();
    expect(clientsSection?.className).toContain('bg-[#EBF1FF]');
    expect(clientsSection?.className).toContain('dark:bg-dark-surface');

    for (const brand of CLIENT_BRANDS) {
      expect(within(clientsSection as HTMLElement).getByText(brand.name)).toBeTruthy();
    }
  });

  it('renders all 7 verified Google reviews strictly between 4 and 5 stars', () => {
    expect(TESTIMONIAL_SLOTS).toHaveLength(7);
    for (const item of TESTIMONIAL_SLOTS) {
      expect(item.rating).toBeGreaterThanOrEqual(4);
      expect(item.rating).toBeLessThanOrEqual(5);
    }

    render(<App />);

    const reviewsHeading = screen.getByRole('heading', {
      name: 'What Our Clients Say About Us.',
    });
    const reviewsSection = reviewsHeading.closest('section');
    expect(reviewsSection).not.toBeNull();

    for (const item of TESTIMONIAL_SLOTS) {
      expect(
        within(reviewsSection as HTMLElement).getAllByText(item.clientName)
          .length
      ).toBeGreaterThanOrEqual(1);
    }

    // Switch featured review via card click
    const mkjCard = within(reviewsSection as HTMLElement)
      .getByText('MKJ Jewellery')
      .closest('button');
    expect(mkjCard).not.toBeNull();
    fireEvent.click(mkjCard as HTMLButtonElement);
    expect(
      within(reviewsSection as HTMLElement).getAllByText(/MKJ Jewellery/).length
    ).toBeGreaterThanOrEqual(2);
  });

  it('renders exact official social links (Instagram, Facebook, LinkedIn, YouTube) and contact details safely', () => {
    render(<App />);

    for (const social of SOCIAL_LINKS) {
      const anchors = screen.getAllByRole('link', { name: social.label });
      expect(anchors.length).toBeGreaterThanOrEqual(1);
      for (const anchor of anchors) {
        expect(anchor.getAttribute('href')).toBe(social.href);
        expect(anchor.getAttribute('target')).toBe('_blank');
        expect(anchor.getAttribute('rel')).toContain('noopener');
        expect(anchor.getAttribute('rel')).toContain('noreferrer');
      }
    }

    expect(screen.getAllByText(CONTACT_INFO.businessEmail).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(CONTACT_INFO.phoneDisplay).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(`Landmark: ${OFFICE_INFO.landmark}`)
    ).toBeTruthy();
  });

  it('enforces numeric-only 10-digit +91 phone sanitization, hCaptcha, form validations, and 10s confirmation auto-dismiss', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: 'Submitted' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const { container } = render(<App />);

    const form = container.querySelector('#inquiry-form') as HTMLFormElement;
    expect(form).not.toBeNull();

    // Verify fixed +91 prefix badge next to phone input
    expect(within(form).getByText('+91')).toBeTruthy();

    const nameInput = form.querySelector('input[name="fullName"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const phoneInput = form.querySelector('input[name="phone"]') as HTMLInputElement;
    const messageInput = form.querySelector('textarea[name="message"]') as HTMLTextAreaElement;

    // 1. Phone numeric-only enforcement, 6-9 opening digit guard & +91 paste normalization
    fireEvent.change(phoneInput, { target: { value: 'abc!@#xyz' } });
    expect(phoneInput.value).toBe('');

    for (const invalidLead of ['0', '1', '2', '3', '4', '5']) {
      fireEvent.change(phoneInput, { target: { value: invalidLead } });
      expect(phoneInput.value).toBe('');
      expect(screen.getByRole('alert').textContent).toBe(
        'Indian mobile numbers must start with 6, 7, 8, or 9.'
      );
    }

    fireEvent.change(phoneInput, { target: { value: '6123456789' } });
    expect(phoneInput.value).toBe('6123456789');
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.change(phoneInput, { target: { value: '+91 9876543210' } });
    expect(phoneInput.value).toBe('9876543210');

    fireEvent.change(phoneInput, { target: { value: '09876543210' } });
    expect(phoneInput.value).toBe('9876543210');

    fireEvent.change(phoneInput, { target: { value: '9876543210999' } });
    expect(phoneInput.value).toBe('9876543210');

    // Advance past minimum 1000ms bot fill-time guard
    await act(async () => {
      vi.advanceTimersByTime(1500);
    });

    // 2. Empty full name validation
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe('Please enter your full name.');
    expect(fetchMock).not.toHaveBeenCalled();

    // 3. Invalid email validation
    fireEvent.change(nameInput, { target: { value: 'Hemraj Sharma' } });
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe('Please enter a valid email address.');
    expect(fetchMock).not.toHaveBeenCalled();

    // 4. Short / invalid phone validation (must be 10 digits starting with 6, 7, 8, or 9)
    fireEvent.change(emailInput, { target: { value: 'hemraj@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '98765' } });
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe(
      'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
    );
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(phoneInput, { target: { value: '1234567890' } });
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe(
      'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
    );
    expect(fetchMock).not.toHaveBeenCalled();

    // 5. Short message validation
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(messageInput, { target: { value: 'Hi' } });
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe(
      'Please tell us briefly about your project requirements (at least 5 characters).'
    );
    expect(fetchMock).not.toHaveBeenCalled();

    // 6. Missing hCaptcha validation
    fireEvent.change(messageInput, {
      target: { value: 'Need digital marketing and Meta ads for our Jaipur brand.' },
    });
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe(
      'Please complete the hCaptcha verification before submitting.'
    );
    expect(fetchMock).not.toHaveBeenCalled();

    // 7. Complete hCaptcha and submit valid form
    const verifyBtn = screen.getByRole('button', { name: 'Verify Test hCaptcha' });
    fireEvent.click(verifyBtn);

    await act(async () => {
      fireEvent.submit(form);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [requestUrl, requestInit] = fetchMock.mock.calls[0];
    expect(requestUrl).toBe('https://api.web3forms.com/submit');
    const submittedBody = JSON.parse(String(requestInit?.body));
    expect(submittedBody.access_key).toBe('dc9c4b80-0b56-4c24-9c52-5beebfa77878');
    expect(submittedBody['h-captcha-response']).toBe('verified-test-hcaptcha-token');
    expect(submittedBody.name).toBe('Hemraj Sharma');
    expect(submittedBody.email).toBe('hemraj@example.com');
    expect(submittedBody.phone).toBe('+91 9876543210');

    // Confirmation banner is shown and form inputs reset
    const statusBanner = screen.getByRole('status');
    expect(statusBanner.textContent).toContain('Thank you, Hemraj Sharma!');
    expect(nameInput.value).toBe('');
    expect(phoneInput.value).toBe('');

    // Still visible at 9,000ms
    await act(async () => {
      vi.advanceTimersByTime(9000);
    });
    expect(screen.queryByRole('status')).not.toBeNull();

    // Automatically dismissed at exactly 10,000ms without page refresh
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('blocks rapid automated submissions and enforces honeypot & client rate limiting', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const { container } = render(<App />);
    const form = container.querySelector('#inquiry-form') as HTMLFormElement;

    const nameInput = form.querySelector('input[name="fullName"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const phoneInput = form.querySelector('input[name="phone"]') as HTMLInputElement;
    const messageInput = form.querySelector('textarea[name="message"]') as HTMLTextAreaElement;
    const honeypotInput = form.querySelector('input[name="website"]') as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: 'Bot Check' } });
    fireEvent.change(emailInput, { target: { value: 'bot@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(messageInput, { target: { value: 'Testing automated rapid submit protection.' } });

    // Rapid submission (< 1000ms) is blocked
    fireEvent.click(screen.getByRole('button', { name: 'Verify Test hCaptcha' }));
    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toBe(
      'Please review your enquiry details and try submitting again.'
    );
    expect(fetchMock).not.toHaveBeenCalled();

    // Honeypot filled -> silently ignored without calling external fetch
    await act(async () => {
      vi.advanceTimersByTime(1500);
    });
    fireEvent.change(honeypotInput, { target: { value: 'https://spam.example.com' } });
    fireEvent.submit(form);
    expect(fetchMock).not.toHaveBeenCalled();

    // Rate limiting: 3 recent submissions in localStorage block the 4th attempt
    const now = Date.now();
    localStorage.setItem(
      'abglobal_enquiry_hits',
      JSON.stringify([now - 1000, now - 2000, now - 3000])
    );
    fireEvent.change(nameInput, { target: { value: 'Rate Check' } });
    fireEvent.change(emailInput, { target: { value: 'rate@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(messageInput, { target: { value: 'Testing submission throttling limit.' } });
    fireEvent.change(honeypotInput, { target: { value: '' } });

    fireEvent.submit(form);
    expect(screen.getByRole('alert').textContent).toContain(
      'Too many enquiries sent recently'
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('unmounts Preloader cleanly after intro or Skip Intro so no overlay ever blocks clicks', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    expect(container.querySelector('[aria-label="Loading AB GLOBAL"]')).not.toBeNull();

    // Advance into exiting phase: pointer-events-none must immediately allow clicks underneath
    act(() => {
      vi.advanceTimersByTime(950);
    });
    const exitingOverlay = container.querySelector('[aria-label="Loading AB GLOBAL"]');
    expect(exitingOverlay?.className).toContain('pointer-events-none');

    // Complete intro: preloader is completely removed from DOM
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(container.querySelector('[aria-label="Loading AB GLOBAL"]')).toBeNull();

    cleanup();
    render(<App />);
    const skipButton = screen.getByRole('button', { name: /skip intro/i });
    fireEvent.click(skipButton);
    expect(screen.queryByRole('button', { name: /skip intro/i })).toBeNull();
  });

  it('handles all Header, Footer, Hero CTA, Portfolio Grid/Showcase/Start a Project, and Request Consultation clicks reliably', () => {
    setupMatchMedia(true);
    const scrollToSpy = vi.fn();
    window.scrollTo = scrollToSpy;

    const { container } = render(<App />);

    // Mock distinct section positions to assert deterministic offset-adjusted coordinates
    const sectionOffsets: Record<string, number> = {
      home: 0,
      about: 640,
      services: 1400,
      portfolio: 2400,
      blog: 4800,
      contact: 5600,
    };
    Object.entries(sectionOffsets).forEach(([id, top]) => {
      const el = container.querySelector(`#${id}`);
      if (el) {
        vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
          top,
          bottom: top + 400,
          left: 0,
          right: 1200,
          width: 1200,
          height: 400,
          x: 0,
          y: top,
          toJSON: () => ({}),
        });
      }
    });

    // 1. Header primary navigation links + Get Free Consultation
    const header = container.querySelector('header.main-header') as HTMLElement;
    const primaryNav = within(header).getByRole('navigation', { name: 'Primary navigation' });
    for (const label of ['Home', 'About Us', 'Portfolio', 'Blog', 'Contact Us']) {
      scrollToSpy.mockClear();
      fireEvent.click(within(primaryNav).getByRole('link', { name: label }));
      expect(scrollToSpy).toHaveBeenCalledTimes(1);
    }

    scrollToSpy.mockClear();
    fireEvent.click(within(header).getByRole('link', { name: 'Get Free Consultation' }));
    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 5600 - 88, behavior: 'auto' })
    );

    // 2. Hero CTAs (Get Free Consultation & Explore Our Services)
    const heroSection = container.querySelector('section#home') as HTMLElement;
    scrollToSpy.mockClear();
    fireEvent.click(within(heroSection).getByRole('link', { name: /Get Free Consultation/i }));
    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 5600 - 88 })
    );

    scrollToSpy.mockClear();
    fireEvent.click(within(heroSection).getByRole('link', { name: /Explore Our Services/i }));
    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 1400 - 88 })
    );

    // 3. Portfolio Grid, Showcase, and Start a Project buttons
    const portfolioSection = container.querySelector('section#portfolio') as HTMLElement;
    const gridBtn = within(portfolioSection).getByRole('button', { name: 'Grid' });
    const showcaseBtn = within(portfolioSection).getByRole('button', { name: 'Showcase' });

    expect(portfolioSection.querySelectorAll('.sot-project-card').length).toBeGreaterThan(0);
    fireEvent.click(showcaseBtn);
    expect(showcaseBtn.getAttribute('aria-pressed')).toBe('true');
    expect(portfolioSection.querySelectorAll('.des-portfolio-panel').length).toBeGreaterThan(0);

    fireEvent.click(gridBtn);
    expect(gridBtn.getAttribute('aria-pressed')).toBe('true');
    expect(portfolioSection.querySelectorAll('.sot-project-card').length).toBeGreaterThan(0);

    scrollToSpy.mockClear();
    fireEvent.click(within(portfolioSection).getByRole('link', { name: /Start a Project/i }));
    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 5600 - 88 })
    );

    // 4. Service Modal -> Request Consultation scrolls to #contact and preselects service
    const servicesSection = container.querySelector('section#services') as HTMLElement;
    fireEvent.click(within(servicesSection).getByRole('button', { name: 'Open Meta Ads details' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: 'Meta Ads' })).toBeTruthy();

    scrollToSpy.mockClear();
    fireEvent.click(within(dialog).getByRole('button', { name: /Request Consultation/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 5600 - 88 })
    );
    expect(screen.getByRole('button', { name: /Service Required/i }).textContent).toContain('Meta Ads');

    // 5. Footer Quick Links & Footer Service buttons
    const footer = container.querySelector('footer') as HTMLElement;
    for (const label of ['Home', 'About Us', 'Services', 'Portfolio', 'Blog', 'Contact Us']) {
      scrollToSpy.mockClear();
      fireEvent.click(within(footer).getByRole('link', { name: label }));
      expect(scrollToSpy).toHaveBeenCalledTimes(1);
    }

    fireEvent.click(within(footer).getByRole('button', { name: 'Website Development' }));
    expect(within(screen.getByRole('dialog')).getByRole('heading', { name: 'Website Development' })).toBeTruthy();
  });

  it('aborts slow enquiry requests after 8.5s timeout and keeps WhatsApp/Email fallback open past 10s', async () => {
    vi.useFakeTimers();

    const fetchMock = vi.fn().mockImplementation(
      (_url: string, init?: RequestInit) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('The operation was aborted.', 'AbortError'));
          });
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    const { container } = render(<App />);
    const form = container.querySelector('#inquiry-form') as HTMLFormElement;
    const nameInput = form.querySelector('input[name="fullName"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const phoneInput = form.querySelector('input[name="phone"]') as HTMLInputElement;
    const messageInput = form.querySelector('textarea[name="message"]') as HTMLTextAreaElement;

    fireEvent.change(nameInput, { target: { value: 'Shaan Ansari' } });
    fireEvent.change(emailInput, { target: { value: 'shaan@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(messageInput, {
      target: { value: 'Need E-commerce Management support for our brand.' },
    });

    await act(async () => {
      vi.advanceTimersByTime(1500);
    });

    fireEvent.click(screen.getByRole('button', { name: 'Verify Test hCaptcha' }));
    await act(async () => {
      fireEvent.submit(form);
    });

    // Verify Web3Forms payload includes access_key and h-captcha-response
    const [requestUrl, requestInit] = fetchMock.mock.calls[0];
    expect(requestUrl).toBe('https://api.web3forms.com/submit');
    const submittedBody = JSON.parse(String(requestInit?.body));
    expect(submittedBody.access_key).toBe('dc9c4b80-0b56-4c24-9c52-5beebfa77878');
    expect(submittedBody['h-captcha-response']).toBe('verified-test-hcaptcha-token');

    // Advance past 8.5s request timeout -> aborts cleanly instead of hanging indefinitely
    await act(async () => {
      vi.advanceTimersByTime(8600);
      await Promise.resolve();
      await Promise.resolve();
    });

    const fallbackBanner = screen.getByRole('status');
    expect(fallbackBanner.textContent).toContain('The email server took too long to respond');
    expect(within(fallbackBanner).getByRole('link', { name: /Continue on WhatsApp/i })).toBeTruthy();
    expect(within(fallbackBanner).getByRole('link', { name: /Send via Email/i })).toBeTruthy();

    // Fallback banner stays visible past 10s so user can click WhatsApp or Email, and can be manually dismissed
    await act(async () => {
      vi.advanceTimersByTime(12000);
    });
    expect(screen.queryByRole('status')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Dismiss enquiry status/i }));
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('includes complete SEO meta tags, Schema.org JSON-LD, full 6-category coverage, and theabglobal.in CNAME/sitemap setup', () => {
    const rootDir = path.resolve(__dirname, '../..');
    const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
    const cname = fs.readFileSync(path.join(rootDir, 'public/CNAME'), 'utf-8').trim();
    const robots = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf-8');

    expect(cname).toBe('theabglobal.in');
    expect(robots).toContain('Sitemap: https://theabglobal.in/sitemap.xml');
    expect(sitemap).toContain('<loc>https://theabglobal.in/</loc>');

    expect(indexHtml).toContain('<link rel="canonical" href="https://theabglobal.in/" />');
    expect(indexHtml).toContain('property="og:url" content="https://theabglobal.in/"');
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"');
    expect(indexHtml).toContain('type="application/ld+json"');
    expect(indexHtml).toContain('"ProfessionalService"');
    expect(indexHtml).toContain('"FAQPage"');

    const { container } = render(<App />);

    // Verify all 6 blog categories render published articles cleanly
    const blogSection = container.querySelector('section#blog') as HTMLElement;
    for (const category of [
      'Digital Marketing',
      'Social Media',
      'Business Growth',
      'Branding & Design',
      'Advertising',
      'Technology',
    ]) {
      fireEvent.click(within(blogSection).getByRole('tab', { name: category }));
      expect(blogSection.querySelectorAll('article').length).toBeGreaterThanOrEqual(1);
    }

    // Verify all 6 portfolio categories display real showcase items cleanly
    const portfolioSection = container.querySelector('section#portfolio') as HTMLElement;
    for (const category of [
      'Social Media Marketing',
      'Graphic Design',
      'Video Production',
      'Website Development',
      'Meta & Google Ads',
      'Influencer Campaigns',
    ]) {
      fireEvent.click(within(portfolioSection).getByRole('tab', { name: category }));
      expect(portfolioSection.querySelectorAll('.sot-project-card').length).toBeGreaterThanOrEqual(1);
    }

    // Verify Industries & Reach SEO section renders
    expect(
      screen.getByRole('heading', { name: 'Domain Expertise Built for Competitive Markets.' })
    ).toBeTruthy();
  });
});
