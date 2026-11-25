import { useState } from "react";
import AddressForm from "./addressForm";

const Addresses = ({user, addNew, setaddNew, addressForm, setAddressForm, setCount, count}) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleSelectAddress = (index) => {
    if (count !== 1) return;
    setAddressForm({
      email: user?.addresses[index]?.email || "",
      name: user?.addresses[index]?.name || "",
      street: user?.addresses[index]?.street || "",
      city: user?.addresses[index]?.city || "",
      state: user?.addresses[index]?.state || "",
      phone: user?.addresses[index]?.phone || "",
      zipcode: user?.addresses[index]?.zipcode || "",
      remember: false
    });
    setCount(2);
    setSelectedIndex(index);
  };

  const handleToggleAddNew = () => {
    if (!addNew) {
      setSelectedIndex(null);
      setAddressForm({
        email: "",
        name: "",
        street: "",
        city: "",
        state: "",
        phone: "",
        zipcode: "",
        remember: false
      });
      setCount(1);
      setaddNew(true);
    } else {
      setaddNew(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
        {user?.addresses?.map((address, index) => (
          <div 
            onClick={() => handleSelectAddress(index)} 
            key={index} 
            className={`${count===1 ? "cursor-pointer hover:border-gray-400" : "cursor-not-allowed"} flex flex-col gap-[7px] p-6 border-2 rounded-xl transition-colors ${selectedIndex === index ? "border-yellow-400 bg-yellow-50/20" : "border-gray-200"}`}
          >
            <div className="flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">Address {index + 1}</h2>
                {selectedIndex === index && <span className="text-xs bg-yellow-400/20 text-yellow-800 font-medium px-2 py-0.5 rounded">Selected</span>}
            </div>
            <p className="font-medium text-gray-800">{address?.name}</p>
            <p className="text-sm text-gray-600">{address?.email} • {address?.phone}</p>
            <p className="text-sm text-gray-600">{address?.street}, {address?.city}, {address?.state} - {address?.zipcode}</p>
          </div>
        ))}
        {selectedIndex === null && (
          <button 
            type="button"
            onClick={handleToggleAddNew} 
            className="w-full h-[36px] bg-black hover:bg-gray-800 text-white font-medium rounded-lg text-[13px] transition-colors"
          >
            {addNew ? "Cancel" : "Add New Address"}
          </button>
        )}
        {addNew && (
          <AddressForm 
            addressForm={addressForm} 
            setAddressForm={setAddressForm} 
            setCount={setCount} 
            count={count || 1} 
            addNew={addNew}
          />
        )}
    </div>
  );
};

export default Addresses;
