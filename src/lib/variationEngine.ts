export interface InvitationTemplate {
  id: string;
  tone: 'Warm' | 'Fun' | 'Elegant' | 'Playful' | 'Formal' | 'Poetic';
  text: string; // Template string with placeholders like {name}, {date}, {occasion}
}

export const generateVariations = (
  occasion: string,
  details: { host?: string; guestOfHonor?: string; date?: string; time?: string; location?: string; rsvp?: string },
  templates: InvitationTemplate[]
) => {
  return templates.map(template => {
    let output = template.text
      .replace(/{occasion}/g, occasion)
      .replace(/{host}/g, details.host || '[Host Name]')
      .replace(/{guestOfHonor}/g, details.guestOfHonor || '[Guest of Honor]')
      .replace(/{date}/g, details.date || '[Date]')
      .replace(/{time}/g, details.time || '[Time]')
      .replace(/{location}/g, details.location || '[Location]')
      .replace(/{rsvp}/g, details.rsvp || '[RSVP Info]');
    
    return {
      id: template.id,
      tone: template.tone,
      content: output
    };
  });
};
