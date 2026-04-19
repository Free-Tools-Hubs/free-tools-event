export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-black">Terms of Service</h1>
        <p className="text-slate-500 italic">Effective Date: April 19, 2026</p>
      </section>

      <div className="space-y-8 text-slate-400 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">1. Agreement to Terms</h2>
          <p>
            By accessing or using EventHub, you agree to be bound by these Terms of Service. 
            If you disagree with any part of the terms, you may not access the service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">2. Use License</h2>
          <p>
            Permission is granted to use the tools on EventHub for personal or commercial event planning purposes. 
            This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Attempt to decompile or reverse engineer any software contained on the website;</li>
            <li>Remove any copyright or other proprietary notations from the materials;</li>
            <li>Use the site in any manner that could disable, overburden, or impair the site.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">3. Disclaimer</h2>
          <p>
            The materials on EventHub are provided on an 'as is' basis. EventHub makes no warranties, 
            expressed or implied, and hereby disclaims and negates all other warranties including, 
            without limitation, implied warranties of merchantability or fitness for a particular purpose.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">4. Limitations</h2>
          <p>
            In no event shall EventHub or its suppliers be liable for any damages (including, without 
            limitation, damages for loss of data or profit) arising out of the use or inability to use 
            the materials on EventHub.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">5. Governing Law</h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws, 
            and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
          </p>
        </section>
      </div>
    </div>
  )
}
