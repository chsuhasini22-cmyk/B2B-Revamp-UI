
"use client";
import React, { useState, useRef, useEffect } from "react";
import Select from "react-select";
import countryList from "react-select-country-list";
import ReactCountryFlag from "react-country-flag";


export default function RegisterOrgPage() {
  const [subscriptionType, setSubscriptionType] = useState('Monthly');
  const [step, setStep] = useState(1);
  // Add state for password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // OTP resend timer
  const [otpTimer, setOtpTimer] = useState(120);
  useEffect(() => {
    if (step === 3 && otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [step, otpTimer]);
  const [orgName, setOrgName] = useState("");
  const [orgType, setOrgType] = useState("");
  const [otherOrgType, setOtherOrgType] = useState("");
  const [country, setCountry] = useState({ value: "US", label: "United States" });
  const countryOptions = countryList().getData();
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  // Step 2 fields
  const [primaryName, setPrimaryName] = useState("");
  const [designation, setDesignation] = useState("");
  const [contact, setContact] = useState("");

  // Step 3: OTP
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = Array.from({ length: 6 }, () => useRef<HTMLInputElement>(null));

  // Step 4: Login Setup
  const [loginEmail] = useState("sunnydale123@gmail.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showSubscriptionScreen, setShowSubscriptionScreen] = useState(false);
  const isStep4Valid =
    password.trim() !== "" &&
    confirmPassword.trim() !== "" &&
    password === confirmPassword &&
    agreeTerms;

  // Validation for step 1
  const isStep1Valid =
    orgName.trim() !== "" &&
    orgType.trim() !== "" &&
    country.value.trim() !== "" &&
    line1.trim() !== "" &&
    (orgType !== "Other" || otherOrgType.trim() !== "");

  // Validation for step 2
  const isStep2Valid =
    primaryName.trim() !== "" &&
    designation.trim() !== "" &&
    contact.trim() !== "";

  // Validation for step 3 (OTP)
  const isStep3Valid = otp.every((digit) => digit.trim() !== "");

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
      
      {/* Header */}
      <header className="w-full flex items-center px-12 py-6">
        <img src="/Live150.png" alt="Live150 Logo" className="w-10 h-10 mr-3" />
        <span className="text-2xl font-bold text-[#23235F]">Live<span className="text-[#FF5E17]">150</span></span>
      </header>
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center">
{!showSubscriptionScreen ? (
  <div className="bg-white rounded-2xl shadow-md p-12 w-full max-w-xl mx-auto flex flex-col items-center relative" style={{ height: '600px', minHeight: '600px' }}>
          <h2 className="text-xl font-bold text-[#23235F] mb-2">Register your Organization</h2>
          {/* Progress Bar */}
          <div className="w-full flex gap-2 mb-6 mt-2">
            <div className={`h-2 rounded flex-1 ${step>=1?'bg-[#FF5E17]':'bg-[#E5E5E5]'}`} />
            <div className={`h-2 rounded flex-1 ${step>=2?'bg-[#FF5E17]':'bg-[#E5E5E5]'}`} />
            <div className={`h-2 rounded flex-1 ${step>=3?'bg-[#FF5E17]':'bg-[#E5E5E5]'}`} />
            <div className={`h-2 rounded flex-1 ${step>=4?'bg-[#FF5E17]':'bg-[#E5E5E5]'}`} />
            <div className={`h-2 rounded flex-1 ${step>=5?'bg-[#FF5E17]':'bg-[#E5E5E5]'}`} />
          </div>
          <div className="w-full overflow-y-auto" style={{ maxHeight: '420px' }}>
            {step === 1 && (
              <>
                <div className="font-semibold text-[#23235F] mb-2 text-base">Organization details</div>
                <div className="w-full border-b border-[#E5E5E5] mb-4"></div>
                <label className="block text-xs mb-1">Organization name</label>
                <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Organization name" value={orgName} onChange={e => setOrgName(e.target.value)} />
                <label className="block text-xs mb-1">Type of organization</label>
                <div className="flex gap-2 mb-4">
                  {['Clinic', 'Wellness Center', 'Fitness Center', 'Other'].map(type => (
                    <button key={type} type="button" className={`px-3 py-1 rounded-full border text-xs ${orgType===type?'border-[#FF5E17] bg-[#FFF7F0] text-[#FF5E17]':'border-[#E5E5E5] bg-white text-[#23235F]'}`} onClick={()=>setOrgType(type)}>{type}</button>
                  ))}
                </div>
                {orgType === 'Other' && (
                  <>
                    <label className="block text-xs mb-1">Enter your organization type</label>
                    <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Enter your organization type" value={otherOrgType} onChange={e => setOtherOrgType(e.target.value)} />
                  </>
                )}
                <label className="block text-xs mb-1">Address</label>
                <div className="mb-2">
                  <label className="block text-xs mb-1 text-[#8B889D]">Country</label>
                  <div className="relative">
                    <Select
                      options={countryOptions}
                      value={country}
                      onChange={(newValue) => {
                        if (newValue) setCountry(newValue);
                      }}
                      classNamePrefix="react-select"
                      className="w-full text-sm"
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          backgroundColor: '#F8F8F8',
                          borderColor: '#E5E5E5',
                          minHeight: '40px',
                          boxShadow: 'none',
                        }),
                        singleValue: (provided) => ({
                          ...provided,
                          color: '#8B889D',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }),
                        option: (provided) => ({
                          ...provided,
                          color: '#23235F',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }),
                      }}
                      formatOptionLabel={(option) => (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <ReactCountryFlag countryCode={option.value} svg style={{ width: '1.5em', height: '1.5em', borderRadius: '50%' }} />
                          <span>{option.label}</span>
                        </div>
                      )}
                    />
                  </div>
                </div>
                <label className="block text-xs mb-1 text-[#8B889D]">Address line 1 and line 2</label>
                <input className="w-full mb-2 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Line 1" value={line1} onChange={e => setLine1(e.target.value)} />
                <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Line 2 (optional)" value={line2} onChange={e => setLine2(e.target.value)} />
              </>
            )}
            {step === 2 && (
              <>
                <div className="font-semibold text-[#23235F] mb-2 text-base">Primary Contact Person</div>
                <div className="w-full border-b border-[#E5E5E5] mb-4"></div>
                <label className="block text-xs mb-1">Primary contact name</label>
                <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Name" value={primaryName} onChange={e => setPrimaryName(e.target.value)} />
                <label className="block text-xs mb-1">Designation</label>
                <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Designation" value={designation} onChange={e => setDesignation(e.target.value)} />
                <label className="block text-xs mb-1">Official email ID or contact number</label>
                <input className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm" placeholder="Email ID or contact number" value={contact} onChange={e => setContact(e.target.value)} />
              </>
            )}
            {step === 3 && (
              <>
                <div className="font-semibold text-[#23235F] mb-2 text-base">Enter OTP</div>
                <div className="w-full border-b border-[#E5E5E5] mb-4"></div>
                <div className="mb-2 text-[#23235F] font-semibold flex items-center whitespace-nowrap">
                  An OTP has been sent to <span className="font-normal text-[#30286D] ml-1">sunnydale123@gmail.com</span>.
                </div>
                <label className="block text-xs mb-1 mt-4">Enter OTP</label>
                <div className="flex gap-4 mb-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={otpRefs[idx]}
                      type="text"
                      maxLength={1}
                      className={`w-16 h-16 text-center text-2xl border rounded bg-[#F8F8F8] focus:outline-none focus:border-[#FF5E17] ${digit ? 'border-[#FF5E17]' : 'border-[#E5E5E5]'}`}
                      value={digit}
                      onChange={e => {
                        const val = e.target.value.replace(/[^0-9]/g, "");
                        const newOtp = [...otp];
                        newOtp[idx] = val;
                        setOtp(newOtp);
                        if (val && idx < 5) {
                          otpRefs[idx + 1].current?.focus();
                        }
                      }}
                      onKeyDown={e => {
                        if (e.key === "Backspace" && !otp[idx] && idx > 0) {
                          otpRefs[idx - 1].current?.focus();
                        }
                      }}
                    />
                  ))}
                </div>
                <div className="text-xs text-[#30286D] mb-6 flex items-center">
                  Did not receive OTP yet? 
                  <span 
                    className={`font-semibold cursor-pointer ml-1 ${otpTimer === 0 ? '' : 'pointer-events-none opacity-50'}`}
                    onClick={() => {
                      if (otpTimer === 0) setOtpTimer(120);
                    }}
                  >Resend</span> 
                  <span className="ml-2">{otpTimer}s</span>
                </div>
              </>
            )}
            {step === 4 && (
              <>
                <div className="font-semibold text-[#23235F] mb-2 text-base">Login Setup</div>
                <div className="w-full border-b border-[#E5E5E5] mb-4"></div>
                <label className="block text-xs mb-1">Official email ID or contact number</label>
                <input
                  className="w-full mb-4 px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm"
                  value={loginEmail}
                  disabled
                />
                <label className="block text-xs mb-1">Set new password</label>
                <div className="relative">
                  <input
                    className="w-full px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm pr-10"
                    type={showPassword ? "text" : "password"}
                    placeholder="Set password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2 focus:outline-none"
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <img src={showPassword ? "/Eye.svg" : "/Eye Off.svg"} alt="Show/Hide Password" width={16} height={17} />
                  </button>
                </div>
                <div className="text-xs text-[#8B889D] mb-4">Note: Your password must include uppercase and lowercase letters, at least one number, and a special character.</div>
                <label className="block text-xs mb-1">Re-enter new password</label>
                <div className="relative">
                  <input
                    className="w-full px-4 py-2 rounded bg-[#F8F8F8] border border-[#E5E5E5] text-sm pr-10"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-2 focus:outline-none"
                    tabIndex={-1}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    <img src={showConfirmPassword ? "/Eye.svg" : "/Eye Off.svg"} alt="Show/Hide Password" width={16} height={17} />
                  </button>
                </div>
                {(password && confirmPassword && password !== confirmPassword) && (
                  <div className="flex items-center mt-2 mb-4 text-[#FF5E17] text-sm">
                    <svg width="16" height="16" fill="none" viewBox="0 0 16 16" className="mr-1"><circle cx="8" cy="8" r="8" fill="#FF5E17"/><rect x="7.25" y="4" width="1.5" height="6" rx="0.75" fill="white"/><rect x="7.25" y="11" width="1.5" height="1.5" rx="0.75" fill="white"/></svg>
                    The passwords don’t match.
                  </div>
                )}
                <div className="h-4"></div>
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={e => setAgreeTerms(e.target.checked)}
                    className="mr-2 w-4 h-4 accent-[#FF5E17]"
                  />
                  <span className="text-xs text-[#23235F]">By continuing, I agree to the <span className="text-[#FF5E17] font-semibold cursor-pointer">Terms & Conditions</span> and <span className="text-[#FF5E17] font-semibold cursor-pointer">Privacy Policy</span>.</span>
                </div>
              </>
            )}
              {step === 5 && (
                <>
                  <div className="font-semibold text-[#23235F] mb-2 text-base">Buy a Subscription</div>
                  <div className="w-full border-b border-[#E5E5E5] mb-4"></div>
                  <div className="flex mb-6">
                    <button
                      className={`px-6 py-2 border border-[#E5E5E5] text-sm font-semibold focus:outline-none ${subscriptionType==='Monthly' ? 'text-[#FF5E17] bg-white' : 'text-[#23235F] bg-[#F7F7F7]'} rounded-l-lg`}
                      style={{ borderRight: 'none' }}
                      onClick={()=>setSubscriptionType('Monthly')}
                    >Monthly</button>
                    <button
                      className={`px-6 py-2 border border-[#E5E5E5] text-sm font-semibold focus:outline-none ${subscriptionType==='Annually' ? 'text-[#FF5E17] bg-white' : 'text-[#23235F] bg-[#F7F7F7]'} rounded-r-lg -ml-px`}
                      onClick={()=>setSubscriptionType('Annually')}
                    >Annually</button>
                  </div>
                  <div className="flex flex-col gap-4">
                    {[1,2,3].map((card) => (
                      <div key={card} className="flex items-center bg-[#F5F5F7] rounded-xl px-6 py-3">
                        <div className="flex-1 h-8"></div>
                          <button
                            className="bg-[#30286D] text-white font-semibold px-4 py-1.5 rounded-md ml-4 text-sm min-w-[120px]"
                            onClick={() => setShowSubscriptionScreen(true)}
                          >
                            Subscribe now
                          </button>
                        </div>
                    ))}
                  </div>
                  <div className="w-full mt-8">
                    <div className="border-t border-[#E5E5E5] w-full mt-6 mb-2"></div>
                    <div className="flex justify-center w-full pt-8 pb-2">
                      <span className="text-[#30286D] text-base font-semibold">Skip to Free Trial</span>
                    </div>
                  </div>
                </>
              )}
          </div>
          <div className="w-full flex gap-4 mt-6 absolute left-0 bottom-0 px-12 pb-8">
            {step === 1 && (
              <>
                <button className="flex-1 py-2 rounded-lg border border-[#E5E5E5] text-[#23235F] font-semibold bg-white text-sm" onClick={()=>window.location.href='/'}>Back to Home</button>
                <button
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm ${isStep1Valid ? 'bg-[#30286D] text-white' : 'bg-[#E5E5E5] text-[#8B889D] cursor-not-allowed'}`}
                  disabled={!isStep1Valid}
                  onClick={()=>setStep(2)}
                >Next</button>
              </>
            )}
            {step === 2 && (
              <>
                <button className="flex-1 py-2 rounded-lg border border-[#E5E5E5] text-[#23235F] font-semibold bg-white text-sm" onClick={()=>setStep(1)}>Back</button>
                <button
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm ${isStep2Valid ? 'bg-[#30286D] text-white' : 'bg-[#E5E5E5] text-[#8B889D] cursor-not-allowed'}`}
                  disabled={!isStep2Valid}
                  onClick={()=>setStep(3)}
                >Next</button>
              </>
            )}
            {step === 3 && (
              <>
                <button className="flex-1 py-2 rounded-lg border border-[#E5E5E5] text-[#23235F] font-semibold bg-white text-sm" onClick={()=>setStep(2)}>Back</button>
                <button
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm ${isStep3Valid ? 'bg-[#30286D] text-white' : 'bg-[#E5E5E5] text-[#8B889D] cursor-not-allowed'}`}
                  disabled={!isStep3Valid}
                  onClick={()=>setStep(4)}
                >Next</button>
              </>
            )}
            {step === 4 && (
              <>
                <button className="flex-1 py-2 rounded-lg border border-[#E5E5E5] text-[#23235F] font-semibold bg-white text-sm" onClick={()=>setStep(3)}>Back</button>
                <button
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm ${isStep4Valid ? 'bg-[#30286D] text-white' : 'bg-[#E5E5E5] text-[#8B889D] cursor-not-allowed'}`}
                  disabled={!isStep4Valid}
                  onClick={()=>{if(isStep4Valid){setStep(5);}}}
                >Next</button>
              </>
            )}
          </div>
        </div>
) : (
          <div className="bg-white rounded-2xl shadow-md p-12 w-full max-w-xl mx-auto flex flex-col items-center justify-center" style={{ height: '600px', minHeight: '600px' }}>
            <div className="flex flex-col items-center w-full">
              <div className="bg-[#30286D] rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#30286D"/>
                  <path d="M17 9.5L10.75 15.5L7 12" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#23235F] mb-2">Payment Successful.</h2>
              <p className="text-base text-[#23235F] mb-1 text-center">Congratulations! Your <span className="font-bold text-[#FF7A2F]">ABC Plan</span> is now active.</p>
              <p className="text-sm text-[#7B7B93] mb-6">Valid till 20 Dec, 2025</p>
              <button className="bg-[#FF7A2F] text-white font-semibold px-6 py-3 rounded-md w-full mt-2" onClick={() => window.location.href = '/login'}>
                Take me to login
              </button>
            </div>
          </div>
   )}
      </main>
    </div>
    
  );
}
