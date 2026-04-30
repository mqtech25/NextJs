import { Check } from "lucide-react";

export default function Pricing(){
    return(
        <section id="pricing" className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-slate-600">Scalable pricing for individuals and organizations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-slate-500 mb-2">Personal</h3>
              <div className="text-4xl font-black mb-6">$0<span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-slate-600">
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> Basic Analytics</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> Single User</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> 1 Linked Bank</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-colors">Start for free</button>
            </div>
            {/* Pro */}
            <div className="bg-slate-900 p-8 rounded-3xl border-2 border-indigo-500 shadow-2xl relative flex flex-col scale-105 z-10">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Best Value</div>
              <h3 className="text-lg font-bold text-slate-400 mb-2">Professional</h3>
              <div className="text-4xl font-black mb-6 text-white">$19<span className="text-lg font-normal text-slate-500">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-indigo-400" /> Advanced Analytics</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-indigo-400" /> Up to 5 Users</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-indigo-400" /> Unlimited Banks</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-indigo-400" /> priority Support</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-900/50">Get Started Pro</button>
            </div>
            {/* Business */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-slate-500 mb-2">Enterprise</h3>
              <div className="text-4xl font-black mb-6">$49<span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-slate-600">
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> Custom Reporting</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> Unlimited Users</li>
                <li className="flex items-center gap-2"><Check className="w-5 h-5 text-green-500" /> API Access</li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-colors">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>
    );
}