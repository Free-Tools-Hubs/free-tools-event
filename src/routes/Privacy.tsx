export default function Privacy() {
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-black">Privacy Policy</h1>
        <p className="text-slate-500 italic">Last Updated: {date}</p>
      </section>

      <div className="space-y-8 text-slate-400 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">1. Introduction</h2>
          <p>
            Welcome to EventHub. We are committed to protecting your personal information and your right to privacy. 
            This Privacy Policy explains how we use your information when you visit our website and use our tools.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">2. Data Privacy & Local Storage</h2>
          <p>
            EventHub is a **100% client-side application**. This means that any data you enter into our tools 
            (including guest lists, invitation messages, and budget details) is processed and stored locally 
            on your device using technologies like LocalStorage and IndexedDB. 
          </p>
          <p className="p-4 bg-brand-500/5 border-l-4 border-brand-500 rounded-r-xl">
            <strong>Crucial Point:</strong> We do not store your event data on our servers. We do not have access 
            to the information you generate or store within the app.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">3. Information We Collect</h2>
          <p>
            We use Google Analytics and Google AdSense to improve our service and serve advertisements. 
            These services may collect technical information such as:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your IP address and general geographic location</li>
            <li>Browser type and operating system</li>
            <li>Pages visited and time spent on the site</li>
            <li>Interaction data via cookies</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">4. Cookies</h2>
          <p>
            We use cookies to personalize content and ads, and to analyze our traffic. You can choose to 
            disable cookies through your individual browser options.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">5. AdSense Compliance</h2>
          <p>
            This site uses Google AdSense. Google's use of advertising cookies enables it and its partners 
            to serve ads to users based on their visit to this site and/or other sites on the Internet. 
            Users may opt out of personalized advertising by visiting Ads Settings.
          </p>
        </section>
      </div>
    </div>
  )
}
