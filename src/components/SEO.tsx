// @ts-nocheck
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  noindex?: boolean;
}

const defaultSEO = {
  title: 'GAUVA - Smart Mobility for Rural India | School Bus Tracking & Ride Booking',
  description: 'GAUVA brings smart mobility to rural India. Track school buses in real-time, book bike, auto, and cab rides instantly. Live GPS tracking, safety alerts, transparent pricing.',
  keywords: 'GAUVA, rural mobility, school bus tracking, ride booking, bike taxi, auto rickshaw, cab booking, GPS tracking, Amalapuram',
  image: '/assest/gauva%20services%20app.png',
  url: 'https://gauva.com',
  type: 'website',
};

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  noindex = false,
}: SEOProps) {
  const location = useLocation();
  const currentUrl = url || `https://gauva.com${location.pathname}`;
  const seoTitle = title || defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoKeywords = keywords || defaultSEO.keywords;
  const seoImage = image || defaultSEO.image;
  const fullImageUrl = seoImage.startsWith('http') ? seoImage : `https://gauva.com${seoImage}`;

  useEffect(() => {
    // Update document title
    document.title = seoTitle;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, attribute: string = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Primary meta tags
    updateMetaTag('title', seoTitle);
    updateMetaTag('description', seoDescription);
    updateMetaTag('keywords', seoKeywords);
    updateMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow');

    // Open Graph tags
    updateMetaTag('og:title', seoTitle, 'property');
    updateMetaTag('og:description', seoDescription, 'property');
    updateMetaTag('og:image', fullImageUrl, 'property');
    updateMetaTag('og:url', currentUrl, 'property');
    updateMetaTag('og:type', type, 'property');

    // Twitter tags
    updateMetaTag('twitter:title', seoTitle);
    updateMetaTag('twitter:description', seoDescription);
    updateMetaTag('twitter:image', fullImageUrl);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // Structured Data
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seoTitle,
      description: seoDescription,
      url: currentUrl,
      image: fullImageUrl,
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        name: 'GAUVA',
        url: 'https://gauva.com',
      },
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"][data-seo]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.setAttribute('data-seo', 'true');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);
  }, [seoTitle, seoDescription, seoKeywords, fullImageUrl, currentUrl, type, noindex]);

  return null;
}

