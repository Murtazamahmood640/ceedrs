import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { Mail, ArrowLeft, Star, Clock, MoreVertical, ShieldCheck, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/mock-email')({
  component: MockEmailClient,
});

function MockEmailClient() {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  
  useEffect(() => {
    const creds = localStorage.getItem('bythawk_admin_credentials');
    if (creds) {
      try {
        setData(JSON.parse(creds));
      } catch (e) {}
    } else {
      setData({
        email: 'ahmed@example.com',
        slug: 'example-corp',
        companyName: 'Example Corp',
        plan: 'Professional'
      });
    }
  }, []);

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate({ to: '/admin-setup' });
  };

  if (!data) return null;

  return (
    <div className="min-h-screen bg-[#F1F3F4] flex flex-col font-sans">
      {/* Mock Gmail Header */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 flex flex-col justify-between py-1 cursor-pointer">
            <div className="w-full h-0.5 bg-gray-500 rounded-full"></div>
            <div className="w-full h-0.5 bg-gray-500 rounded-full"></div>
            <div className="w-full h-0.5 bg-gray-500 rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-8 w-8 text-[#EA4335]" />
            <span className="text-xl text-gray-600 font-medium tracking-tight">Mail</span>
          </div>
        </div>
        <div className="w-[600px] bg-[#F1F3F4] h-12 rounded-lg flex items-center px-4">
          <span className="text-gray-500 text-sm">Search mail</span>
        </div>
        <div className="h-8 w-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
          A
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Mock Sidebar */}
        <aside className="w-64 bg-white hidden md:flex flex-col p-4 pr-0 gap-1 shrink-0 border-r border-gray-200">
          <button className="bg-[#C2E7FF] text-[#001D35] font-bold py-3 px-6 rounded-2xl flex items-center gap-4 w-fit mb-4">
            <span className="text-2xl leading-none -mt-1">+</span> Compose
          </button>
          <div className="flex items-center gap-4 px-6 py-2 bg-[#D3E3FD] text-[#041E49] rounded-r-full font-bold text-sm">
            <Mail className="h-4 w-4" /> Inbox <span className="ml-auto font-bold">1</span>
          </div>
          <div className="flex items-center gap-4 px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-r-full font-medium text-sm">
            <Star className="h-4 w-4" /> Starred
          </div>
          <div className="flex items-center gap-4 px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-r-full font-medium text-sm">
            <Clock className="h-4 w-4" /> Snoozed
          </div>
        </aside>

        {/* Email Content */}
        <main className="flex-1 bg-white m-4 rounded-3xl overflow-hidden flex flex-col shadow-sm">
          <div className="h-14 border-b border-gray-100 flex items-center px-4 gap-4 text-gray-500 shrink-0">
            <Link to="/register/success" className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="h-5 w-px bg-gray-300"></div>
            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">Inbox</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-10">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-normal text-gray-900 mb-8">
                Your ByThawkHR account is ready — {data.companyName}
              </h1>

              <div className="flex items-start gap-4 mb-8">
                <div className="h-10 w-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">
                  B
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-gray-900 mr-2">ByThawkHR Team</span>
                      <span className="text-xs text-gray-500">&lt;hello@bythawkhr.com&gt;</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500 text-sm">
                      <span>Just now</span>
                      <Star className="h-4 w-4" />
                      <MoreVertical className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    to {data.email}
                  </div>
                </div>
              </div>

              {/* The Actual Email Body */}
              <div className="ml-14 bg-white border border-gray-200 rounded-xl overflow-hidden font-sans shadow-sm">
                <div className="bg-gradient-to-r from-primary to-accent p-8 text-center text-white">
                  <h2 className="text-3xl font-extrabold mb-2">Welcome to ByThawkHR!</h2>
                  <p className="text-lg opacity-90">Your workspace is successfully provisioned and ready.</p>
                </div>
                
                <div className="p-8 text-gray-700 space-y-6 text-base">
                  <p>Hi there,</p>
                  <p>
                    We're thrilled to have <strong>{data.companyName}</strong> on board. Your organisation's dedicated portal has been set up on our Enterprise Cloud.
                  </p>

                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-green-500" /> Your Admin Credentials
                    </h3>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                      <div className="text-gray-500">Admin Portal:</div>
                      <div className="col-span-2 font-semibold text-primary break-all">
                        <a href={`https://${data.slug}.bythawkhr.com/admin`} className="hover:underline flex items-center gap-1">
                          https://{data.slug}.bythawkhr.com/admin <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                      <div className="text-gray-500">Login Email:</div>
                      <div className="col-span-2 font-semibold">{data.email}</div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-gray-500">Temp Password:</div>
                      <div className="col-span-2">
                        <code className="bg-gray-200 px-2 py-1 rounded font-mono text-gray-900">BTHK-{Math.random().toString(36).substring(2, 8).toUpperCase()}</code>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800 text-sm">
                    <strong>Security Notice:</strong> For security purposes, you will be forced to change your temporary password upon your first login.
                  </div>

                  <div className="pt-4 text-center">
                    <button 
                      onClick={handleLinkClick}
                      className="inline-block bg-primary text-white font-bold text-lg px-8 py-4 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
                    >
                      Click here to set up your account
                    </button>
                    <p className="text-xs text-gray-500 mt-3">This link will expire in 24 hours.</p>
                  </div>

                  <hr className="border-gray-200 my-6" />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Plan Selected</p>
                      <p className="font-bold">{data.plan} Tier</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Getting Started</p>
                      <a href="#" className="text-primary hover:underline font-medium">Watch Onboarding Video →</a>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
