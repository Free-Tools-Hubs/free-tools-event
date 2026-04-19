const fs = require('fs');
const path = require('path');

const occasions = [
  'Birthday', 'Wedding', 'Baby Shower', 'Graduation', 'Anniversary', 
  'Corporate Party', 'Halloween', 'Christmas', 'New Year', 'Retirement',
  'Engagement', 'Bridal Shower', 'Housewarming', 'Bachelorette', 'Bachelor',
  'Sweet 16', 'Quinceañera', 'Funeral', 'Memorial', 'Family Reunion',
  'Office Party', 'Dinner Party', 'Cocktail Party', 'Holiday Party', 'Garden Party',
  'Super Bowl Party', 'Gender Reveal', 'Prom', 'Homecoming', 'Baptism',
  'Bar Mitzvah', 'Bat Mitzvah', 'Workshop', 'Seminar', 'Conference',
  'Product Launch', 'Grand Opening', 'Retreat', 'Fundraiser', 'Gala', 'BBQ', 'Pool Party'
]; // 42 occasions

const toolTypes = [
  { slug: 'invitation-message', name: 'Invitation Message' },
  { slug: 'checklist', name: 'Planning Checklist' },
  { slug: 'budget-estimator', name: 'Budget Estimator' },
  { slug: 'email-invite', name: 'Email Invite' },
  { slug: 'sms-invite', name: 'SMS Invite' },
  { slug: 'thank-you-note', name: 'Thank You Note' },
  { slug: 'program-schedule', name: 'Program Schedule' },
  { slug: 'gift-list', name: 'Gift Registry List' },
  { slug: 'guest-list-template', name: 'Guest List Template' }
]; // 9 tool types

const tones = ['Warm', 'Elegant', 'Fun', 'Formal']; // 4 tones/themes

const configs = [];

occasions.forEach(occasion => {
  toolTypes.forEach(tool => {
    tones.forEach(tone => {
      const slug = `${occasion.toLowerCase().replace(/\s+/g, '-')}-${tone.toLowerCase()}-${tool.slug}`;
      configs.push({
        slug,
        occasion,
        toolType: tool.slug.includes('invite') || tool.slug.includes('message') || tool.slug.includes('note') ? 'invitation-message' : 
                   tool.slug.includes('checklist') || tool.slug.includes('list') || tool.slug.includes('schedule') ? 'checklist' : 'budget-estimator',
        toolName: tool.name,
        tone: tone,
        title: `Free ${tone} ${occasion} ${tool.name} Generator`,
        description: `Generate unique, ${tone.toLowerCase()} ${occasion} ${tool.name.toLowerCase()} in seconds. No sign-up required, 100% free tool.`,
        heroCopy: `Create the Perfect ${tone} ${occasion} ${tool.name}`,
        faq: [
          { q: `How do I use this ${occasion} tool?`, a: `Simply fill in your event details above and click generate to get started!` },
          { q: `Is this ${occasion} ${tool.name} free?`, a: `Yes, all our tools are 100% free and run entirely in your browser.` }
        ]
      });
    });
  });
});

// Total: 42 * 9 * 4 = 1512 entries

console.log(`Generating ${configs.length} page configurations...`);

const dataDir = path.join(__dirname, '../src/data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(
  path.join(dataDir, 'pageConfigs.json'),
  JSON.stringify(configs, null, 2)
);

// Sitemap generator part
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://event.freetoolshubs.com/</loc><priority>1.0</priority></url>
  ${configs.map(c => `
  <url>
    <loc>https://event.freetoolshubs.com/${c.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);

console.log('Successfully seeded 1500+ page configurations and sitemap.xml');
