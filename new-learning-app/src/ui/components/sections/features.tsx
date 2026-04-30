import { ShieldCheck, Zap, Globe, BarChart3, Smartphone, Check } from "lucide-react";

export default function Features(){
    return(
        <section id="features" className="py-24 bg-white border-y border-slate-200 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-slate-600">Everything you need to master your money.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <ShieldCheck />, title: "Bank-Grade Security", desc: "Your data is encrypted with 256-bit SSL protocols for maximum safety." },
              { icon: <Zap />, title: "Instant Transfers", desc: "Move money between accounts in milliseconds with our zero-lag engine." },
              { icon: <Globe />, title: "Global Access", desc: "Manage your portfolio across 150+ currencies with real-time exchange rates." },
              { icon: <BarChart3 />, title: "Deep Analytics", desc: "Visual reports that help you identify spending patterns and saving opportunities." },
              { icon: <Smartphone />, title: "Mobile Optimized", desc: "Access your dashboard anywhere with our native iOS and Android apps." },
              { icon: <Check />, title: "Tax Ready", desc: "Automated export tools that make tax season a walk in the park." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}