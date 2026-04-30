import {ChevronRight} from "lucide-react"


export default function Hero(){
    return(
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">New: Global Trading v2.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            Smart Finance for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Modern Teams.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Manage your assets, track expenses, and grow your wealth with the world's most intuitive financial dashboard. Secure, fast, and built for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2">
              Start Free Trial <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              Watch Demo
            </button>
          </div>
          <div className="mt-16 relative">
             {/* Abstract Dashboard Graphic */}
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="h-12 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/30">
                <div className="h-32 bg-indigo-50 rounded-xl border border-indigo-100 flex items-end p-4">
                  <div className="w-full bg-indigo-200 h-1/2 rounded-t-lg"></div>
                </div>
                <div className="h-32 bg-white rounded-xl border border-slate-200 shadow-sm flex items-end p-4">
                   <div className="w-full bg-slate-200 h-3/4 rounded-t-lg"></div>
                </div>
                <div className="h-32 bg-white rounded-xl border border-slate-200 shadow-sm flex items-end p-4">
                   <div className="w-full bg-slate-200 h-1/3 rounded-t-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}