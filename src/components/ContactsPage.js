import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Mail, Phone, MapPin, Plus, Trash2, Search, Building2 } from 'lucide-react';

const initialContacts = [
  { id: 1, name: 'Sarah Chen', role: 'Enterprise Lead', company: 'Acme Corp', email: 'sarah@acme.com', location: 'San Francisco', type: 'partner' },
  { id: 2, name: 'Mike Ross', role: 'Sales Director', company: 'Venture Inc', email: 'mike@venture.com', location: 'New York', type: 'client' },
  { id: 3, name: 'Yuki Tanaka', role: 'Regional Manager', company: 'Tokyo Tech', email: 'yuki@tokyotech.jp', location: 'Tokyo', type: 'partner' },
  { id: 4, name: 'Lim Wei', role: 'CEO', company: 'Singapore AI', email: 'wei@sgai.sg', location: 'Singapore', type: 'investor' },
  { id: 5, name: 'Alex Kumar', role: 'Data Scientist', company: 'Internal', email: 'alex@company.com', location: 'Remote', type: 'team' },
  { id: 6, name: 'Jamie Lee', role: 'Engineering Lead', company: 'Internal', email: 'jamie@company.com', location: 'Remote', type: 'team' },
];

export default function ContactsPage() {
  const { state } = useApp();
  const { contacts } = state.kpiData;
  const [contactList, setContactList] = useState(initialContacts);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', role: '', company: '', email: '', location: '' });

  const filtered = contactList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  );

  const addContact = () => {
    if (!newContact.name.trim()) return;
    setContactList([...contactList, { ...newContact, id: Date.now(), type: 'contact' }]);
    setNewContact({ name: '', role: '', company: '', email: '', location: '' });
    setShowAdd(false);
  };

  const typeColors = {
    partner: 'bg-blue-50 text-blue-600',
    client: 'bg-emerald-50 text-emerald-600',
    investor: 'bg-violet-50 text-violet-600',
    team: 'bg-amber-50 text-amber-600',
    contact: 'bg-surface-100 text-surface-600'
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-surface-900">Contacts</h2>
        <p className="text-surface-500 mt-1">Connections and stakeholders</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="kpi-value">{contacts.totalConnections}</p>
              <p className="kpi-label">Total Connections</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="kpi-value">{contacts.newThisMonth}</p>
              <p className="kpi-label">New This Month</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="kpi-value">{contacts.meetings}</p>
              <p className="kpi-label">Meetings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-600" />
            <h3 className="font-semibold text-surface-900">All Contacts</h3>
          </div>
          <button onClick={() => setShowAdd(!showAdd)} className="btn-primary text-sm py-1.5 px-3">
            <Plus className="w-4 h-4" />
            Add Contact
          </button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search contacts..."
            className="w-full pl-9 pr-4 py-2 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {showAdd && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 p-4 bg-surface-50 rounded-lg animate-fade-in">
            <input placeholder="Name" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} className="input-field" />
            <input placeholder="Role" value={newContact.role} onChange={e => setNewContact({...newContact, role: e.target.value})} className="input-field" />
            <input placeholder="Company" value={newContact.company} onChange={e => setNewContact({...newContact, company: e.target.value})} className="input-field" />
            <input placeholder="Email" value={newContact.email} onChange={e => setNewContact({...newContact, email: e.target.value})} className="input-field" />
            <input placeholder="Location" value={newContact.location} onChange={e => setNewContact({...newContact, location: e.target.value})} className="input-field" />
            <button onClick={addContact} className="btn-primary">Add</button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map(contact => (
            <div key={contact.id} className="flex items-start gap-3 p-4 bg-surface-50 rounded-lg group hover:bg-surface-100 transition-colors">
              <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-surface-900">{contact.name}</p>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${typeColors[contact.type] || typeColors.contact}`}>
                    {contact.type}
                  </span>
                </div>
                <p className="text-xs text-surface-500">{contact.role} at {contact.company}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-xs text-surface-400 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> {contact.email}
                  </span>
                  <span className="text-xs text-surface-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {contact.location}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setContactList(contactList.filter(c => c.id !== contact.id))}
                className="p-1.5 hover:bg-red-50 text-surface-400 hover:text-red-500 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
