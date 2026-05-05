import { useId, useState } from 'react';

export default function UseIdDemo() {
  const id = useId();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    newsletter: false,
    role: '',
  });

  const roles = ['developer', 'designer', 'manager', 'other'];

  return (
    <div className="mx-auto max-w-lg p-6">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">useId (React 18)</h2>

      <p className="mb-6 text-gray-600">
        <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-primary-600">useId()</code>{' '}
        generates unique IDs that are stable between server and client. Perfect for accessibility with forms.
      </p>

      <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {/* Email with useId */}
        <div>
          <label
            htmlFor={`${id}-email`}
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email Address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            aria-describedby={`${id}-email-hint`}
          />
          <p id={`${id}-email-hint`} className="mt-1 text-xs text-gray-500">
            We'll never share your email with anyone.
          </p>
        </div>

        {/* Password with useId */}
        <div>
          <label
            htmlFor={`${id}-password`}
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id={`${id}-password`}
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Min 8 characters"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            aria-describedby={`${id}-password-hint`}
          />
          <p id={`${id}-password-hint`} className="mt-1 text-xs text-gray-500">
            Must be at least 8 characters long.
          </p>
        </div>

        {/* Radio group with useId */}
        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-gray-700">Role</legend>
          <div className="space-y-2">
            {roles.map((role) => (
              <label key={role} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`${id}-role`}
                  value={role}
                  checked={formData.role === role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 capitalize">{role}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Checkbox with useId */}
        <label className="flex items-center gap-2">
          <input
            id={`${id}-newsletter`}
            type="checkbox"
            checked={formData.newsletter}
            onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-700">Subscribe to newsletter</span>
        </label>

        {/* Generated ID display */}
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Generated useId prefix:</p>
          <code className="font-mono text-sm text-primary-600">{id}</code>
        </div>
      </div>
    </div>
  );
}
