
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  MapPin, Plus, Trash2, Star, Home, Briefcase,
  Loader2, Pencil, X
} from 'lucide-react';
import { supabase } from '../lib/supabase';

type Address = {
  id: string;
  address_type: string;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
};

type AddressForm = {
  address_type: string;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
};

const emptyForm: AddressForm = {
  address_type: 'Home',
  full_name: '',
  phone: '',
  address_line: '',
  city: '',
  state: '',
  pincode: '',
};

export default function Addresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState<AddressForm>(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function loadAddresses() {
    setLoading(true);

    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setAddresses(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadAddresses();
  }, []);

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setMessage('');
  }

  function openEditForm(address: Address) {
    setForm({
      address_type: address.address_type,
      full_name: address.full_name,
      phone: address.phone,
      address_line: address.address_line,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });

    setEditingId(address.id);
    setShowForm(true);
    setMessage('');
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveAddress(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setMessage('Please log in to manage your addresses.');
      setSaving(false);
      return;
    }

    let error;

    if (editingId) {
      const result = await supabase
        .from('addresses')
        .update(form)
        .eq('id', editingId)
        .eq('user_id', user.id);

      error = result.error;
    } else {
      const result = await supabase
        .from('addresses')
        .insert({
          ...form,
          user_id: user.id,
          is_default: addresses.length === 0,
        });

      error = result.error;
    }

    if (error) {
      setMessage(error.message);
    } else {
      closeForm();
      await loadAddresses();
      setMessage(
        editingId
          ? 'Address updated successfully!'
          : 'Address saved successfully!'
      );
    }

    setSaving(false);
  }

  async function deleteAddress(id: string) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this address?'
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from('addresses')
      .delete()
      .eq('id', id);

    if (error) {
      setMessage(error.message);
    } else {
      await loadAddresses();
      setMessage('Address deleted successfully.');
    }
  }

  async function makeDefault(id: string) {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setMessage('Please log in first.');
      return;
    }

    const { error: clearError } = await supabase
      .from('addresses')
      .update({ is_default: false })
      .eq('user_id', user.id)
      .eq('is_default', true);

    if (clearError) {
      setMessage(clearError.message);
      return;
    }

    const { error } = await supabase
      .from('addresses')
      .update({ is_default: true })
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      setMessage(error.message);
    } else {
      await loadAddresses();
      setMessage('Default address updated.');
    }
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white px-5 py-12">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-10 gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-gray-400 mb-2">
              YOUR ACCOUNT
            </p>
            <h1 className="text-3xl font-semibold">My Addresses</h1>
            <p className="text-gray-400 text-sm mt-2">
              Manage your delivery locations.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-white text-black px-4 py-3 text-sm font-semibold"
          >
            <Plus size={17} />
            Add Address
          </button>
        </div>

        {message && (
          <p className="mb-5 text-sm text-gray-300">{message}</p>
        )}

        {showForm && (
          <form
            onSubmit={saveAddress}
            className="border border-white/15 p-6 mb-8 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">
                {editingId ? 'Edit delivery address' : 'New delivery address'}
              </h2>

              <button type="button" onClick={closeForm}>
                <X size={20} />
              </button>
            </div>

            <div className="flex gap-3 flex-wrap">
              {['Home', 'Work', 'Other'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setForm({ ...form, address_type: type })
                  }
                  className={`px-4 py-2 border text-sm ${
                    form.address_type === type
                      ? 'bg-white text-black border-white'
                      : 'border-white/20 text-gray-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {([
              ['full_name', 'Full name'],
              ['phone', 'Mobile number'],
              ['address_line', 'House / Street / Area'],
              ['city', 'City'],
              ['state', 'State'],
              ['pincode', 'PIN code'],
            ] as const).map(([key, label]) => (
              <input
                key={key}
                required
                placeholder={label}
                value={form[key]}
                onChange={(e) =>
                  setForm({ ...form, [key]: e.target.value })
                }
                className="w-full bg-white/5 border border-white/15 px-4 py-3 text-sm outline-none focus:border-white"
              />
            ))}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-white text-black px-6 py-3 text-sm font-semibold disabled:opacity-50"
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Address'
                    : 'Save Address'}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="border border-white/20 px-6 py-3 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex items-center gap-2 text-gray-400">
            <Loader2 className="animate-spin" size={18} />
            Loading addresses...
          </div>
        ) : addresses.length === 0 ? (
          <div className="border border-dashed border-white/20 p-12 text-center">
            <MapPin className="mx-auto mb-4 text-gray-500" size={35} />
            <h2 className="text-lg font-medium">No saved addresses</h2>
            <p className="text-gray-400 text-sm mt-2">
              Add your first delivery address.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="border border-white/15 p-6"
              >
                <div className="flex justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      {address.address_type === 'Work' ? (
                        <Briefcase size={17} />
                      ) : (
                        <Home size={17} />
                      )}

                      <span className="font-semibold">
                        {address.address_type}
                      </span>

                      {address.is_default && (
                        <span className="text-xs bg-white text-black px-2 py-1">
                          DEFAULT
                        </span>
                      )}
                    </div>

                    <p className="font-medium">{address.full_name}</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {address.phone}
                    </p>
                    <p className="text-sm text-gray-300 mt-2">
                      {address.address_line}, {address.city},{' '}
                      {address.state} - {address.pincode}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => openEditForm(address)}
                      className="text-gray-400 hover:text-white"
                      title="Edit address"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => deleteAddress(address.id)}
                      className="text-gray-400 hover:text-red-400"
                      title="Delete address"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {!address.is_default && (
                  <button
                    onClick={() => makeDefault(address.id)}
                    className="flex items-center gap-2 text-sm text-gray-300 mt-5 hover:text-white"
                  >
                    <Star size={15} />
                    Set as default
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
