export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-black">About <span className="gradient-text">EventHub</span></h1>
        <p className="text-xl text-slate-400">
          We believe that planning life's most important moments shouldn't be stressful or expensive.
        </p>
      </section>

      <div className="prose prose-invert max-w-none space-y-8">
        <section className="card-premium">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-slate-400 leading-relaxed">
            EventHub was created to provide high-quality, professional-grade planning tools to everyone, 
            completely free of charge. We leverage AI-assisted generation to provide unique invitations, 
            smart checklists, and accurate budget estimators that feel human-written and tailored to your specific needs.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">100% Client-Side</h3>
            <p className="text-slate-400">
              Your privacy is our priority. All data you enter into our tools stays on your device. 
              We don't store your guest lists, budgets, or personal messages on any servers.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">No Sign-up Required</h3>
            <p className="text-slate-400">
              We hate friction as much as you do. You can use every single one of our 1,500+ tools 
              without ever creating an account or providing an email address.
            </p>
          </div>
        </div>

        <section className="text-center py-12">
          <h2 className="text-3xl font-bold mb-6">Ready to start planning?</h2>
          <a href="/explore" className="btn-premium inline-block">Explore All Tools</a>
        </section>
      </div>
    </div>
  )
}
