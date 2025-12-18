import React, { useState, useEffect, useMemo, forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChevronDown, CheckIcon } from "lucide-react";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover";
import { Command, CommandGroup, CommandItem, CommandInput, CommandEmpty } from "@/components/ui/command";
import { countryCodes } from "@/lib/country-codes";
import { cn } from "@/lib/utils";

// Define a CountryCode type to use throughout the component
type CountryCode = {
  code: string;
  dial_code: string;
  name: string;
  flag: string;
};

// Create a custom props interface without extending HTMLInputElement
type PhoneInputProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  defaultCountry?: string;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
};

// Use forwardRef to allow the component to receive refs
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(({
  value,
  onChange,
  error,
  defaultCountry = "IN",
  className,
  ...props
}, ref) => {
  // Controlled popover state
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Initialize state with defaultCountry
  const defaultCountryData = React.useMemo(() => {
    return (countryCodes as CountryCode[]).find(
      (c: CountryCode) => c.code === defaultCountry
    ) || (countryCodes as CountryCode[])[0];
  }, [defaultCountry]);
  
  // Internal state for country and phone
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(defaultCountryData);
  const [phoneNumber, setPhoneNumber] = useState("");
  
  // Flag to prevent update loops
  const isUpdating = React.useRef(false);
  
  // Parse an incoming value once on mount or when value changes
  useEffect(() => {
    // Skip if we're in the middle of an update
    if (isUpdating.current) {
      return;
    }
    
    // Skip empty values
    if (!value) {
      setPhoneNumber("");
      return;
    }
    
    // Extract country code and number from value
    let matchedCountry = null;
    
    // Find if the value starts with any country dial code
    for (const country of countryCodes as CountryCode[]) {
      if (value.startsWith(country.dial_code)) {
        matchedCountry = country;
        break;
      }
    }
    
    if (matchedCountry) {
      // Only update state if it's different to avoid infinite loops
      if (selectedCountry.dial_code !== matchedCountry.dial_code) {
        setSelectedCountry(matchedCountry);
      }
      // Extract the phone number part
      const newPhoneNumber = value.substring(matchedCountry.dial_code.length);
      if (phoneNumber !== newPhoneNumber) {
        setPhoneNumber(newPhoneNumber);
      }
    } else {
      // If no country code found, just set the phone number
      if (phoneNumber !== value) {
        setPhoneNumber(value);
      }
    }
  }, [value, selectedCountry.dial_code, phoneNumber]);
  
  // Filter countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchQuery) return countryCodes as CountryCode[];
    return (countryCodes as CountryCode[]).filter(
      (country: CountryCode) =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.dial_code.includes(searchQuery)
    );
  }, [searchQuery]);
  
  // Handle phone number changes from input
  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = e.target.value;
    setPhoneNumber(newPhone);
    
    // Avoid triggering updates during the onChange handler
    isUpdating.current = true;
    onChange(`${selectedCountry.dial_code}${newPhone}`);
    isUpdating.current = false;
  };
  
  // Handle country selection
  const handleCountrySelect = (country: CountryCode) => {
    setSelectedCountry(country);
    setOpen(false);
    
    // Avoid triggering updates during the onChange handler
    isUpdating.current = true;
    onChange(`${country.dial_code}${phoneNumber}`);
    isUpdating.current = false;
  };

  return (
    <div className="flex flex-col space-y-1.5">
      <div className="flex">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button" // Prevent form submission
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="flex items-center justify-between w-[8rem] border-r-0 rounded-r-none"
            >
              <div className="flex items-center gap-2 truncate">
                <span>{selectedCountry.flag}</span>
                <span className="text-sm">{selectedCountry.dial_code}</span>
              </div>
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0">
            <Command>
              <CommandInput 
                placeholder="Search country..." 
                value={searchQuery}
                onValueChange={setSearchQuery}
              />
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup className="max-h-[300px] overflow-y-auto">
                {filteredCountries.map((country: CountryCode) => (
                  <CommandItem
                    key={country.code}
                    value={`${country.name} ${country.dial_code}`}
                    onSelect={() => handleCountrySelect(country)}
                    className="flex items-center gap-2"
                  >
                    <span>{country.flag}</span>
                    <span>{country.name}</span>
                    <span className="ml-auto text-sm text-muted-foreground">
                      {country.dial_code}
                    </span>
                    {selectedCountry?.code === country.code && (
                      <CheckIcon className="h-4 w-4 text-primary" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
        <Input
          ref={ref} // Forward the ref to the actual input element
          type="tel"
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          className={cn("rounded-l-none", className)}
          placeholder="Phone number"
          {...props}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
});

// Add proper display name for debugging
PhoneInput.displayName = "PhoneInput";