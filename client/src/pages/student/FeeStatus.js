import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function FeeStatus() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get('/auth/me').then(r => setProfile(r.data));
  }, []);

  const isPaid = profile?.feesStatus === 'paid';

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Fee Status</h2>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-md">
        <div className={`rounded-xl p-6 text-center mb-6 ${isPaid ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="text-5xl mb-3">{isPaid ? '✅' : '⚠️'}</div>
          <h3 className={`text-2xl font-bold ${isPaid ? 'text-green-700' : 'text-red-700'}`}>
            {isPaid ? 'Fees Paid' : 'Fees Unpaid'}
          </h3>
          <p className={`text-sm mt-1 ${isPaid ? 'text-green-600' : 'text-red-600'}`}>
            {isPaid ? 'Your hostel fees are up to date.' : 'Please pay your hostel fees to avoid penalties.'}
          </p>
        </div>

        {profile && (
          <div className="space-y-2 text-sm">
            {[
              ['Student Name', profile.name],
              ['Email', profile.email],
              ['Course', profile.course || '-'],
              ['Room', profile.roomId ? `Room ${profile.roomId.roomNumber}` : 'Not assigned'],
              ['Payment Status', profile.feesStatus?.toUpperCase()],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between border-b pb-2 last:border-0">
                <span className="text-gray-500">{label}</span>
                <span className={`font-medium ${label === 'Payment Status' ? (isPaid ? 'text-green-600' : 'text-red-600') : 'text-gray-800'}`}>{value}</span>
              </div>
            ))}
          </div>
        )}

        {!isPaid && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-700">
            Please contact the hostel admin or visit the office to complete your fee payment.
          </div>
        )}
      </div>
    </div>
  );
}
