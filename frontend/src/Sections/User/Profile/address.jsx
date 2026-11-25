import { useContext, useEffect, useState } from "react";
import { Pencil, Trash2, Plus, MapPin, Loader2 } from "lucide-react";
import AddressSkeleton from "./Skeletons/addressSkeleton";
import { addUserAddress, updateUserAddress, deleteUserAddress } from "../../../../API/api";
import { CartProductContext } from "../../../services/context";

const AddressCard = ({ address, index, onEdit, onDelete, isDeleting }) => {
  const addressKey = address._id || index;
  return (
    <div className="relative border border-gray-200 rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-gray-100 rounded-lg text-gray-700">
              <MapPin size={16} />
            </span>
            <h3 className="font-semibold text-gray-800 text-sm">
              {address.label || `Address ${index + 1}`}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(address, index)}
              title="Edit address"
              className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition"
            >
              <Pencil size={15} />
            </button>
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => onDelete(addressKey)}
              title="Delete address"
              className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
            >
              {isDeleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
            </button>
          </div>
        </div>

        <p className="font-semibold text-gray-900 text-base">{address?.name}</p>
        <p className="text-sm text-gray-500 mt-1">{address?.email}</p>
        <p className="text-sm text-gray-500">{address?.phone}</p>
        <div className="mt-3 pt-3 border-t border-gray-100 text-sm text-gray-700 space-y-0.5">
          <p>{address?.street}</p>
          <p>{address?.city}, {address?.state} - {address?.zipcode}</p>
        </div>
      </div>
    </div>
  );
};

export const SavedAddresses = ({ user, loadinguser }) => {
  const { refetch } = useContext(CartProductContext);
  const [addresses, setAddresses] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const initialForm = {
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    street: "",
    city: "",
    state: "",
    zipcode: ""
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (user?.addresses) {
      setAddresses(user.addresses);
    }
  }, [user]);

  const handleEdit = (address, index) => {
    setEditingId(address._id || index);
    setIsAdding(false);
    setErrorMsg("");
    setForm({
      name: address.name || "",
      email: address.email || "",
      phone: address.phone || "",
      street: address.street || "",
      city: address.city || "",
      state: address.state || "",
      zipcode: address.zipcode || ""
    });
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setErrorMsg("");
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      street: "",
      city: "",
      state: "",
      zipcode: ""
    });
    setIsAdding(prev => !prev);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveNew = async (e) => {
    e.preventDefault();
    if (!form.name || !form.street || !form.city || !form.state || !form.zipcode || !form.phone) {
      setErrorMsg("Please fill in all required fields (Name, Street, City, State, Zip, Phone).");
      return;
    }

    try {
      setLoadingAction(true);
      setErrorMsg("");
      const res = await addUserAddress(form);
      if (res?.data?.success) {
        setAddresses(res.data.addresses || [...addresses, form]);
        setIsAdding(false);
        setForm(initialForm);
        if (refetch) refetch();
      } else {
        setErrorMsg(res?.data?.message || "Failed to add address");
      }
    } catch (error) {
      console.error("Error adding address:", error);
      setErrorMsg(error?.response?.data?.message || "Failed to save address");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.street || !form.city || !form.state || !form.zipcode || !form.phone) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    try {
      setLoadingAction(true);
      setErrorMsg("");
      const res = await updateUserAddress(editingId, form);
      if (res?.data?.success) {
        setAddresses(res.data.addresses);
        setEditingId(null);
        if (refetch) refetch();
      } else {
        setErrorMsg(res?.data?.message || "Failed to update address");
      }
    } catch (error) {
      console.error("Error updating address:", error);
      setErrorMsg(error?.response?.data?.message || "Failed to update address");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;
    try {
      setDeletingId(id);
      const res = await deleteUserAddress(id);
      if (res?.data?.success) {
        setAddresses(res.data.addresses);
        if (refetch) refetch();
      }
    } catch (error) {
      console.error("Error deleting address:", error);
      alert(error?.response?.data?.message || "Failed to delete address");
    } finally {
      setDeletingId(null);
    }
  };

  return loadinguser ? (
    <AddressSkeleton />
  ) : (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-semibold text-lg text-gray-800">Saved Addresses</h2>
          <p className="text-gray-500 text-sm">Manage your delivery addresses</p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
        >
          <Plus size={16} />
          {isAdding ? "Cancel" : "Add Address"}
        </button>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
          {errorMsg}
        </div>
      )}

      {/* Add New Address Form Modal/Panel */}
      {isAdding && (
        <div className="mb-6 border-2 border-black/10 rounded-2xl p-6 bg-gray-50/50 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-base">Add New Address</h3>
          <form onSubmit={handleSaveNew} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleFormChange}
                placeholder="10-digit mobile number"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleFormChange}
                placeholder="your@email.com"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Street Address *</label>
              <input
                type="text"
                name="street"
                value={form.street}
                onChange={handleFormChange}
                placeholder="123 Street Name, Apartment / Flat No."
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
            <div className="grid grid-cols-3 gap-2 md:col-span-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleFormChange}
                  placeholder="City"
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">State *</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleFormChange}
                  placeholder="State"
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Zipcode *</label>
                <input
                  type="number"
                  name="zipcode"
                  value={form.zipcode}
                  onChange={handleFormChange}
                  placeholder="Zipcode"
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 md:col-span-2 mt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loadingAction}
                className="px-5 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition flex items-center gap-2 disabled:bg-gray-400"
              >
                {loadingAction && <Loader2 size={16} className="animate-spin" />}
                Save Address
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Address Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses?.map((addr, index) => {
          const addressKey = addr._id || index;
          const isCurrentlyEditing = editingId === addressKey;

          return isCurrentlyEditing ? (
            <div key={index} className="border-2 border-black/20 rounded-2xl p-5 bg-white shadow-md flex flex-col justify-between">
              <h4 className="font-semibold text-sm text-gray-800 mb-3">Edit Address</h4>
              <form onSubmit={handleUpdate} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  placeholder="Full Name"
                  className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleFormChange}
                  placeholder="Phone Number"
                  className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleFormChange}
                  placeholder="Email Address"
                  className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                />
                <input
                  type="text"
                  name="street"
                  value={form.street}
                  onChange={handleFormChange}
                  placeholder="Street"
                  className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                  required
                />
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleFormChange}
                    placeholder="City"
                    className="w-full border rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleFormChange}
                    placeholder="State"
                    className="w-full border rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    required
                  />
                  <input
                    type="number"
                    name="zipcode"
                    value={form.zipcode}
                    onChange={handleFormChange}
                    placeholder="Zip"
                    className="w-full border rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-black"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="px-3 py-1.5 rounded-lg border text-xs font-medium hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loadingAction}
                    className="px-3.5 py-1.5 rounded-lg bg-black text-white text-xs font-medium hover:bg-gray-800 transition flex items-center gap-1.5 disabled:bg-gray-400"
                  >
                    {loadingAction && <Loader2 size={13} className="animate-spin" />}
                    Save
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <AddressCard
              key={index}
              address={addr}
              index={index}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isDeleting={deletingId === addressKey}
            />
          );
        })}
      </div>

      {(!addresses || addresses.length === 0) && !isAdding && (
        <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
          <MapPin size={36} className="mx-auto text-gray-400 mb-3" />
          <h3 className="font-semibold text-gray-700 text-base">No Saved Addresses</h3>
          <p className="text-gray-500 text-sm mt-1 mb-4">
            You haven't added any delivery addresses yet.
          </p>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
          >
            <Plus size={16} /> Add Address
          </button>
        </div>
      )}
    </div>
  );
};
