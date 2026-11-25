import { useEffect, useState } from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import "./checkout.css";

const AddressForm = ({ addressForm, setAddressForm, setCount, count = 1, addNew = false }) => {
    const [showbtn, setShowbtn] = useState(false);
    const [check, setCheck] = useState(false);
    const isEditable = count === 1 || Boolean(addNew);

    useEffect(() => {
        if (!addressForm?.email || !addressForm?.name || !addressForm?.street || !addressForm?.city || !addressForm?.state || !addressForm?.phone || !addressForm?.zipcode){
            setShowbtn(false);
        } else {
            setShowbtn(true);
        }
    }, [addressForm]);

    const handleChangeForm = (e) => {
        const {name, type, checked, value} = e.target;
        setAddressForm(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleAddressForm = (e) => {
        e.preventDefault();
        if (isValidEmail(addressForm.email)){
            setCheck(false);
        } else {
            setCheck(true);
            return;
        }
        console.log(addressForm);
        setCount(2);
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

  return (
    <>
        <div className={`${!isEditable ? "cursor-not-allowed" : ""} checkout-section-left bg-white w-full max-w-[600px] relative rounded-md border-2`}>
            <div className="flex justify-between p-[20px] items-center">
                <div className="flex gap-[8px] items-center">
                    <CiDeliveryTruck className="text-[17px]"/>
                    <p className="font-semibold text-gray-800">Shipping Information</p>
                </div>
            </div>
            <form onSubmit={handleAddressForm} className="px-[20px] flex flex-col gap-[15px] pb-[20px] w-full">
                <div className="flex flex-col gap-[5px]">
                    <label className="text-[12px] font-medium ml-[5px]" htmlFor="email">Email</label>
                    <input 
                        disabled={!isEditable} 
                        type="email" 
                        name="email" 
                        id="email"
                        value={addressForm?.email || ""} 
                        onChange={handleChangeForm} 
                        placeholder="your@gmail.com" 
                        className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`}
                    />
                    <p className={`${check ? "block" : "hidden"} text-[10px] text-red-700 ml-[3px] font-medium`}>Enter a valid email</p>
                </div>
                <div className="flex flex-col gap-[5px]">
                    <label className="text-[12px] font-medium ml-[5px]" htmlFor="name">Full Name</label>
                    <input 
                        disabled={!isEditable} 
                        name="name" 
                        id="name"
                        value={addressForm?.name || ""} 
                        onChange={handleChangeForm} 
                        placeholder="John Doe"
                        className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                        type="text"
                    />
                </div>
                <div className="flex flex-col gap-[5px]">
                    <label className="text-[12px] font-medium ml-[5px]" htmlFor="street">Street</label>
                    <input 
                        disabled={!isEditable} 
                        name="street" 
                        id="street"
                        value={addressForm?.street || ""} 
                        onChange={handleChangeForm} 
                        placeholder="123 Main St, Apt 4B"
                        className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                        type="text"
                    />
                </div>
                <div className="flex flex-col sm:flex-row justify-between w-full gap-[10px]">
                    <div className="flex flex-col w-full">
                        <label className="text-[12px] font-medium ml-[5px]" htmlFor="city">City</label>
                        <input 
                            disabled={!isEditable} 
                            name="city" 
                            id="city"
                            value={addressForm?.city || ""} 
                            onChange={handleChangeForm} 
                            placeholder="City"
                            className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                            type="text"
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label className="text-[12px] font-medium ml-[5px]" htmlFor="state">State</label>
                        <input 
                            disabled={!isEditable} 
                            name="state" 
                            id="state"
                            value={addressForm?.state || ""} 
                            onChange={handleChangeForm} 
                            placeholder="State"
                            className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                            type="text"
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label className="text-[12px] font-medium ml-[5px]" htmlFor="zipcode">Zip Code</label>
                        <input 
                            disabled={!isEditable} 
                            name="zipcode" 
                            id="zipcode"
                            value={addressForm?.zipcode || ""} 
                            onChange={handleChangeForm} 
                            placeholder="123456"
                            className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                            type="number"
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-[5px]">
                    <label className="text-[12px] font-medium ml-[5px]" htmlFor="phone">Phone</label>
                    <input 
                        disabled={!isEditable} 
                        name="phone" 
                        id="phone"
                        value={addressForm?.phone || ""} 
                        onChange={handleChangeForm} 
                        placeholder="10-digit mobile number"
                        className={`w-full h-[36px] rounded-md px-[10px] bg-[#f3f3f5] border text-sm focus:outline-none focus:ring-1 focus:ring-black ${!isEditable ? "opacity-60 cursor-not-allowed" : ""}`} 
                        type="tel"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <input 
                        disabled={!isEditable} 
                        type="checkbox" 
                        id="remember"
                        name="remember" 
                        checked={Boolean(addressForm?.remember)} 
                        onChange={handleChangeForm}
                        className="cursor-pointer"
                    />
                    <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer select-none">Remember me for next time</label>
                </div>
                {isEditable && (
                    <button 
                        type="submit"
                        disabled={!showbtn} 
                        className={`w-full h-[38px] rounded-md text-white text-[13px] font-medium transition-colors ${showbtn ? "bg-black hover:bg-gray-800 cursor-pointer" : "bg-gray-400 cursor-not-allowed"}`}
                    >
                        Continue to Delivery
                    </button>
                )}
            </form>
        </div>
    </>
  );
};

export default AddressForm;
