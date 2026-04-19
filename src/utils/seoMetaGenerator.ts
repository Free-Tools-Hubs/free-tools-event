export const updateMetaTags = (config: { title: string; description: string; occasion: string }) => {
  document.title = `${config.title} | EventHub`;
  
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag) {
    descriptionTag.setAttribute('content', config.description);
  }

  // Update OG tags
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', config.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', config.description);

  // JSON-LD Event Schema
  let script = document.getElementById('json-ld-schema');
  if (!script) {
    script = document.createElement('script');
    script.id = 'json-ld-schema';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": config.title,
    "description": config.description,
    "applicationCategory": "Organizer",
    "operatingSystem": "All"
  };

  script.innerHTML = JSON.stringify(schemaData);
};
