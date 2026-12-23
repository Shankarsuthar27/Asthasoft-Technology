import homeServiceCatalog from '../data/homeServiceCatalog.json';
import { customSoftwareFaqs } from '../data/customSoftwareFaqs';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
}

export const SITE_URL = 'https://www.asthasoftindia.com';

export const PRERENDER_ROUTES = [
  '/',
  '/custom-software-development',
  '/website-development',
  '/mobile-app-development-company',
  '/hotel-pms-software-development',
  '/car-rental-software-development',
  '/our-work',
  '/contact',
] as const;

function buildServiceSchema(
  name: string,
  description: string,
  path: string,
  faqs: Array<{ question: string; answer: string }>,
  breadcrumbName: string,
  application?: { name: string; applicationCategory: string }
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}${path}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${path}#service`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: ['India', 'Worldwide'],
        serviceType: name,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${path}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      ...(application
        ? [
            {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}${path}#software`,
              name: application.name,
              applicationCategory: application.applicationCategory,
              operatingSystem: 'Web, iOS, Android',
              description,
              provider: {
                '@id': `${SITE_URL}/#organization`,
              },
            },
          ]
        : []),
    ],
  };
}

export function getSeoConfig(rawPath: string): SeoConfig {
  const currentPath = rawPath.replace(/\/$/, '') || '/';

  if (currentPath === '/contact') {
    return {
      title: 'Hire Dedicated Custom Software & Mobile App Developers | Asthasoft Technologies',
      description:
        'Schedule an enterprise scoping session with Asthasoft Technologies. Hire dedicated custom software developers, fintech specialists, and offshore mobile app engineering pods.',
      path: '/contact',
    };
  }

  if (currentPath === '/our-work') {
    return {
      title: 'Our Work & Enterprise Case Studies | Car Rental ERP & Custom Software | Asthasoft',
      description:
        'Explore real-world software systems engineered by Asthasoft Technologies, featuring JSD Car Rental & Fleet Operations ERP, fintech platforms, and scalable web apps.',
      path: '/our-work',
    };
  }

  if (currentPath === '/mobile-app-development-company') {
    const description =
      'Top-rated mobile app development company building iOS, Android, Flutter and React Native apps. 350+ apps delivered with full source code ownership.';
    return {
      title: 'Mobile App Development Company | Asthasoft',
      description,
      path: '/mobile-app-development-company',
      schema: buildServiceSchema(
        'Mobile App Development Services',
        description,
        '/mobile-app-development-company',
        [
          {
            question: 'How long does it take to develop a custom mobile app?',
            answer:
              'A standard MVP typically takes 6 to 10 weeks, while comprehensive enterprise applications generally require 3 to 5 months.',
          },
          {
            question: 'Which platform is better: native or cross-platform?',
            answer:
              'Native development is ideal for hardware-intensive apps, while Flutter or React Native can reduce time and cost when a shared codebase is suitable.',
          },
        ],
        'Mobile App Development'
      ),
    };
  }

  if (currentPath === '/website-development') {
    const description =
      'Professional website development and custom website design built for speed, SEO, and conversions. Get a modern, mobile-ready site tailored to your business.';
    return {
      title: 'Website Development & Website Design Services | Asthasoft',
      description,
      path: '/website-development',
      schema: buildServiceSchema(
        'Website Development & Website Design Services',
        description,
        '/website-development',
        [
          {
            question: 'What is included in your website development and website design services?',
            answer:
              'Our web development services cover discovery, wireframing, custom website design, responsive frontend engineering, backend or CMS integration, technical SEO setup, QA testing, and production deployment.',
          },
          {
            question: 'How do you make sure the website is SEO-friendly from day one?',
            answer:
              'We use semantic headings, unique route-level title tags and meta descriptions, canonical links, clean URLs, structured data, and static prerendering or SSR so search engines can read the full page.',
          },
        ],
        'Website Development & Design'
      ),
    };
  }

  if (currentPath === '/custom-software-development') {
    const description =
      'Asthasoft builds custom software in India, from business applications and workflow automation to enterprise platforms. Discuss your project and get a quote.';
    return {
      title: 'Custom Software Development Company in India | Asthasoft',
      description,
      path: '/custom-software-development',
      schema: buildServiceSchema(
        'Custom Software Development Services',
        description,
        '/custom-software-development',
        customSoftwareFaqs,
        'Custom Software Development'
      ),
    };
  }

  if (currentPath === '/hotel-pms-software-development') {
    const description =
      'Build a scalable cloud Hotel PMS with booking engine, channel manager, housekeeping and billing automation. Custom hospitality software by Asthasoft.';
    return {
      title: 'Hotel PMS Software Development Company | Asthasoft',
      description,
      path: '/hotel-pms-software-development',
      schema: buildServiceSchema(
        'Hotel PMS Software Development',
        description,
        '/hotel-pms-software-development',
        [
          {
            question: 'Can you build a custom hotel PMS for multiple properties?',
            answer:
              'Yes. We design multi-property architectures with centralized inventory, role-based access, consolidated reporting, and property-level controls.',
          },
          {
            question: 'Can the PMS integrate with OTAs and a direct booking engine?',
            answer:
              'Yes. We integrate channel managers, booking engines, payment gateways, and other hospitality APIs using secure interfaces.',
          },
        ],
        'Hotel PMS Software Development',
        {
          name: 'AsthaPMS',
          applicationCategory: 'BusinessApplication',
        }
      ),
    };
  }

  if (currentPath === '/car-rental-software-development') {
    const description =
      'Custom car rental software and apps with GPS fleet tracking, self-drive booking, automated billing and driver apps. Get a free demo.';
    return {
      title: 'Car Rental Software Development | Asthasoft',
      description,
      path: '/car-rental-software-development',
      schema: buildServiceSchema(
        'Car Rental Software Development',
        description,
        '/car-rental-software-development',
        [
          {
            question: 'Can you build a white-label car rental app?',
            answer:
              'Yes. We build branded customer, driver, and operations apps with your workflows, pricing rules, payment providers, and deployment requirements.',
          },
          {
            question: 'Can the software support GPS and live fleet tracking?',
            answer:
              'Yes. We integrate GPS providers and telematics APIs for live locations, trip history, geofences, alerts, and utilization reports.',
          },
        ],
        'Car Rental Software Development',
        {
          name: 'Asthasoft Car Rental Platform',
          applicationCategory: 'BusinessApplication',
        }
      ),
    };
  }

  return {
    title: 'Custom Software & Mobile App Development | Asthasoft',
    description:
      'Asthasoft develops custom software and mobile apps in India for hospitality, car rental, fintech and enterprise teams. Explore our work and discuss your project.',
    path: '/',
    schema: homeServiceCatalog,
  };
}

function setMetaTag(selector: string, attribute: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

export function applySeo(config: SeoConfig) {
  const url = `${SITE_URL}${config.path}`;

  document.title = config.title;
  setMetaTag('meta[name="description"]', 'content', config.description);
  setMetaTag('link[rel="canonical"]', 'href', url);
  setMetaTag('meta[property="og:title"]', 'content', config.title);
  setMetaTag('meta[property="og:description"]', 'content', config.description);
  setMetaTag('meta[property="og:url"]', 'content', url);
  setMetaTag('meta[name="twitter:title"]', 'content', config.title);
  setMetaTag('meta[name="twitter:description"]', 'content', config.description);

  const existingSchema = document.getElementById('route-schema');
  existingSchema?.remove();

  if (config.schema) {
    const script = document.createElement('script');
    script.id = 'route-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(config.schema);
    document.head.appendChild(script);
  }
}
