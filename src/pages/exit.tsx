"use client";
import { useState } from "react";
import SidebarNavigation from "../components/SidebarNavigation";
import Topbar from "../components/Topbar";
import { Card } from "../components/Card";
import { FileText, UserCheck, CalendarCheck, BadgeCheck, PenTool, Users } from "lucide-react";

export default function ExitPage() {
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [noDues, setNoDues] = useState({ library: false, lab: false, admin: false });
  const [profile, setProfile] = useState({ name: "", email: "", batch: "" });
  const [signed, setSigned] = useState(false);
  const [invited, setInvited] = useState(false);

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col">
      <Topbar title="Exit / Alumni" />
      <div className="flex flex-1">
        <SidebarNavigation collapsed={false} />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Progress Steps */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><CalendarCheck /> Exit Progress</h2>
            <div className="flex gap-4 mb-2">
              {["Exit Form", "No Dues", "Experience Letter", "Alumni Profile", "Invite"].map((label, idx) => (
                <div key={label} className={`flex flex-col items-center ${step === idx + 1 ? "text-primary" : "text-gray-400"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold border-2 ${step === idx + 1 ? "border-primary" : "border-gray-300"}`}>{idx + 1}</span>
                  <span className="text-xs mt-1">{label}</span>
                </div>
              ))}
            </div>
          </Card>
          {/* Exit Form */}
          {step === 1 && (
            <Card className="flex flex-col gap-4">
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><FileText /> Exit Form</h2>
              <form className="flex flex-col gap-2">
                <input type="text" placeholder="Resignation Reason" className="border rounded px-3 py-1" value={reason} onChange={e => setReason(e.target.value)} />
                <input type="date" className="border rounded px-3 py-1" value={lastDate} onChange={e => setLastDate(e.target.value)} />
                <button className="px-4 py-1 bg-primary text-white rounded" onClick={() => setStep(2)}>Next</button>
              </form>
            </Card>
          )}
          {/* No Dues Checklist */}
          {step === 2 && (
            <Card className="flex flex-col gap-4">
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BadgeCheck /> No Dues Checklist</h2>
              <form className="flex flex-col gap-2">
                <label className="flex items-center gap-2"><input type="checkbox" checked={noDues.library} onChange={e => setNoDues({ ...noDues, library: e.target.checked })} />Library Clearance</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={noDues.lab} onChange={e => setNoDues({ ...noDues, lab: e.target.checked })} />Lab Clearance</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={noDues.admin} onChange={e => setNoDues({ ...noDues, admin: e.target.checked })} />Admin Clearance</label>
                <button className="px-4 py-1 bg-primary text-white rounded" onClick={() => setStep(3)}>Next</button>
              </form>
            </Card>
          )}
          {/* Experience Letter PDF Generator */}
          {step === 3 && (
            <Card className="flex flex-col gap-4 items-center justify-center">
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><FileText /> Experience Letter</h2>
              <div className="bg-white border rounded p-4 w-full text-sm shadow">
                <div className="mb-2">To Whom It May Concern,</div>
                <div>This is to certify that [Faculty Name] served as a faculty member from [Start Date] to {lastDate}. Reason for exit: {reason}.</div>
                <div className="mt-2">We wish them success in future endeavors.</div>
                <div className="mt-4 flex items-center gap-2">
                  <PenTool className="text-primary" />
                  <span className="text-xs">E-sign: {signed ? "Signed" : "Pending"}</span>
                  <button className="px-2 py-1 bg-primary text-white rounded ml-2" onClick={() => setSigned(true)}>Sign</button>
                </div>
              </div>
              <button className="px-4 py-1 bg-primary text-white rounded mt-2">Download PDF</button>
              <button className="px-4 py-1 bg-gray-300 text-darkbg rounded mt-2" onClick={() => setStep(4)}>Next</button>
            </Card>
          )}
          {/* Alumni Profile Form */}
          {step === 4 && (
            <Card className="flex flex-col gap-4">
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><UserCheck /> Alumni Profile</h2>
              <form className="flex flex-col gap-2">
                <input type="text" placeholder="Name" className="border rounded px-3 py-1" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
                <input type="email" placeholder="Email" className="border rounded px-3 py-1" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
                <input type="text" placeholder="Batch" className="border rounded px-3 py-1" value={profile.batch} onChange={e => setProfile({ ...profile, batch: e.target.value })} />
                <button className="px-4 py-1 bg-primary text-white rounded" onClick={() => setStep(5)}>Next</button>
              </form>
            </Card>
          )}
          {/* Invite to Alumni Events */}
          {step === 5 && (
            <Card className="flex flex-col gap-4 items-center justify-center">
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Users /> Alumni Event Invite</h2>
              <button className={`px-4 py-1 rounded ${invited ? "bg-green-500 text-white" : "bg-primary text-white"}`} onClick={() => setInvited(true)}>{invited ? "Invited" : "Send Invite"}</button>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
