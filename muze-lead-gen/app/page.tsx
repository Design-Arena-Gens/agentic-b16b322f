'use client';

import { useState } from 'react';

interface Lead {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: Date;
  replied: boolean;
}

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [autoReplyTemplate, setAutoReplyTemplate] = useState(
    'Thank you for reaching out! We received your message and will get back to you within 24 hours.'
  );
  const [enableAutoReply, setEnableAutoReply] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newLead: Lead = {
      id: Date.now().toString(),
      name,
      email,
      message,
      timestamp: new Date(),
      replied: false,
    };

    setLeads([newLead, ...leads]);

    if (enableAutoReply) {
      await sendAutoReply(newLead);
    }

    setName('');
    setEmail('');
    setMessage('');
  };

  const sendAutoReply = async (lead: Lead) => {
    setTimeout(() => {
      setLeads((prevLeads) =>
        prevLeads.map((l) =>
          l.id === lead.id ? { ...l, replied: true } : l
        )
      );
    }, 1000);
  };

  const manualReply = (leadId: string) => {
    setLeads((prevLeads) =>
      prevLeads.map((l) =>
        l.id === leadId ? { ...l, replied: true } : l
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          🎵 Muze Lead Generation System
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Lead Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Submit Lead
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Tell us about your needs..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Submit Lead
              </button>
            </form>
          </div>

          {/* Auto-Reply Settings */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Auto-Reply Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="enableAutoReply"
                  checked={enableAutoReply}
                  onChange={(e) => setEnableAutoReply(e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                />
                <label htmlFor="enableAutoReply" className="ml-3 text-sm font-medium text-gray-700">
                  Enable Automatic Replies
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply Template
                </label>
                <textarea
                  value={autoReplyTemplate}
                  onChange={(e) => setAutoReplyTemplate(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter your auto-reply message..."
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">ℹ️ How it works:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Leads submitted automatically receive a reply</li>
                  <li>• Customize your template above</li>
                  <li>• Toggle auto-reply on/off anytime</li>
                  <li>• Manual replies available for each lead</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Leads Dashboard */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Leads Dashboard ({leads.length})
          </h2>

          {leads.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No leads yet. Submit the form above to see them here!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">
                        {lead.name}
                      </h3>
                      <p className="text-sm text-gray-600">{lead.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {lead.replied ? (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                          ✓ Replied
                        </span>
                      ) : (
                        <>
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
                            Pending
                          </span>
                          <button
                            onClick={() => manualReply(lead.id)}
                            className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                          >
                            Reply
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-2">{lead.message}</p>

                  <p className="text-xs text-gray-500">
                    {lead.timestamp.toLocaleString()}
                  </p>

                  {lead.replied && (
                    <div className="mt-3 bg-green-50 border border-green-200 rounded p-3">
                      <p className="text-sm font-semibold text-green-900 mb-1">
                        Auto-Reply Sent:
                      </p>
                      <p className="text-sm text-green-800">{autoReplyTemplate}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
