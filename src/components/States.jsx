import React, { useState, useRef } from "react";
import "../index.css";

const stateMap = {
  1: "Andhra Pradesh",
  2: "Arunachal Pradesh",
  3: "Assam",
  4: "Bihar",
  5: "Chhattisgarh",
  6: "Goa",
  7: "Gujarat",
  8: "Haryana",
  9: "Himachal Pradesh",
  10: "Jammu and Kashmir",
  11: "Jharkhand",
  12: "Karnataka",
  13: "Kerala",
  14: "Madhya Pradesh",
  15: "Maharashtra",
  16: "Manipur",
  17: "Meghalaya",
  18: "Mizoram",
  19: "Nagaland",
  20: "Odisha",
  21: "Punjab",
  22: "Rajasthan",
  23: "Sikkim",
  24: "Tamil Nadu",
  25: "Tripura",
  26: "Uttar Pradesh",
  27: "Uttarakhand",
  28: "West Bengal",
  29: "Telengana",
};

const capitals = {
  "Andhra Pradesh": "Amaravati",
  "Arunachal Pradesh": "Itanagar",
  "Assam": "Dispur",
  "Bihar": "Patna",
  "Chhattisgarh": "Raipur",
  "Goa": "Panaji",
  "Gujarat": "Gandhinagar",
  "Haryana": "Chandigarh",
  "Himachal Pradesh": "Shimla",
  "Jharkhand": "Ranchi",
  "Karnataka": "Bengaluru",
  "Kerala": "Thiruvananthapuram",
  "Madhya Pradesh": "Bhopal",
  "Maharashtra": "Mumbai",
  "Manipur": "Imphal",
  "Meghalaya": "Shillong",
  "Mizoram": "Aizawl",
  "Nagaland": "Kohima",
  "Odisha": "Bhubaneswar",
  "Punjab": "Chandigarh",
  "Rajasthan": "Jaipur",
  "Sikkim": "Gangtok",
  "Tamil Nadu": "Chennai",
  "Telangana": "Hyderabad",
  "Tripura": "Agartala",
  "Uttar Pradesh": "Lucknow",
  "Uttarakhand": "Dehradun",
  "West Bengal": "Kolkata",
  "Delhi": "New Delhi",
  "Jammu and Kashmir": "Srinagar (Summer), Jammu (Winter)",
  "Telengana": "Hyderabad",
  "Dadra and Nagar Haveli": "Silvassa",
  "Daman and Diu": "Daman",
  "Lakshadweep": "Kavaratti",
  "Puducherry": "Puducherry",
  "Chandigarh": "Chandigarh",
  "Andaman and Nicobar Islands": "Port Blair",
};

const languages = {
  "Andhra Pradesh": "Telugu",
  "Arunachal Pradesh": "English",
  "Assam": "Assamese",
  "Bihar": "Hindi",
  "Chhattisgarh": "Chhattisgarhi",
  "Goa": "Konkani",
  "Gujarat": "Gujarati",
  "Haryana": "Haryanvi",
  "Himachal Pradesh": "Hindi",
  "Jharkhand": "Hindi",
  "Karnataka": "Kannada",
  "Kerala": "Malayalam",
  "Madhya Pradesh": "Hindi",
  "Maharashtra": "Marathi",
  "Manipur": "Manipuri",
  "Meghalaya": "Khasi",
  "Mizoram": "Mizo",
  "Nagaland": "English",
  "Odisha": "Oriya",
  "Punjab": "Punjabi",
  "Rajasthan": "Hindi",
  "Sikkim": "Nepali",
  "Tamil Nadu": "Tamil",
  "Telangana": "Telugu",
  "Tripura": "Bengali",
  "Uttar Pradesh": "Hindi",
  "Uttarakhand": "Hindi",
  "West Bengal": "Bengali",
  "Delhi": "Hindi, Punjabi, Urdu",
  "Jammu and Kashmir": "Kashmiri, Dogri, Hindi, Urdu",
  "Telengana": "Telugu",
  "Dadra and Nagar Haveli": "Gujarati, Hindi",
  "Daman and Diu": "Gujarati, Hindi",
  "Lakshadweep": "Malayalam",
  "Puducherry": "Tamil, Telugu, Malayalam, French",
  "Chandigarh": "Punjabi, Hindi, English",
  "Andaman and Nicobar Islands": "Hindi, English",
};

const monuments = {
  "Tamil Nadu": {
    name: "Brihadeeswara Temple",
    location: "Thanjavur",
    image: "tamil.jpg",
  },
  "Uttar Pradesh": {
    name: "Taj Mahal",
    location: "Agra",
    image: "up.jpeg",
  },
  "Rajasthan": {
    name: "Hawa Mahal",
    location: "Jaipur",
    image: "raj.jpg",
  },
  "Delhi": {
    name: "Qutub Minar",
    location: "Mehrauli",
    image: "delhi.jpeg",
  },
  "Kerala": {
    name: "Jatayu's Earth Center",
    location: "Kollam",
    image: "kl.jpg",
  },
  "West Bengal": {
    name: "Victoria Memorial",
    location: "Kolkata",
    image: "kol.jpg",
  },
  "Telengana": {
    name: "Charminar",
    location: "Hyderabad",
    image: "ap.jpg",
  },
  "Arunachal Pradesh": {
    name: "Dirang Monastery",
    location: "Dirang",
    image: "arunachal.jpeg",
  },
  "Assam": {
    name: "Kamakhya Temple",
    location: "Guwahati",
    image: "assam.jpeg",
  },
  "Bihar": {
    name: "Bodh Gaya",
    location: "Bodh Gaya",
    image: "bihar.jpeg",
  },
  "Chhattisgarh": {
    name: "Laxman Temple",
    location: "Sirpur",
    image: "chat.jpeg",
  },
  "Goa": {
    name: "Basilica of Bom Jesus",
    location: "Old Goa",
    image: "goa.jpeg",
  },
  "Gujarat": {
    name: "Akshardhan Temple",
    location: "Gandhinagar",
    image: "gujarat.jpg",
  },
  "Haryana": {
    name: "Tomb of Sheikh Chilli",
    location: "Thanesar",
    image: "haryana.jpg",
  },
  "Himachal Pradesh": {
    name: "Kangra Fort",
    location: "Kangra",
    image: "him.jpeg",
  },
  "Jharkhand": {
    name: "Jagannath Temple",
    location: "Ranchi",
    image: "jhar.jpeg",
  },
  "Karnataka": {
    name: "Hampi Monuments",
    location: "Hampi",
    image: "hampi.jpg",
  },
  "Madhya Pradesh": {
    name: "Khajuraho Temples",
    location: "Khajuraho",
    image: "khaj.jpeg",
  },
  "Maharashtra": {
    name: "Ajanta Caves",
    location: "Aurangabad",
    image: "ajanta.jpg",
  },
  "Manipur": {
    name: "Kangla Fort",
    location: "Imphal",
    image: "kangla.JPG",
  },
  "Meghalaya": {
    name: "Living Root Bridges",
    location: "Cherrapunji",
    image: "meg.jpg",
  },
  "Mizoram": {
    name: "Solomon's Temple",
    location: "Aizawl",
    image: "sol.jpg",
  },
   "Nagaland": {
    name: "Kohima War Cemetery",
    location: "Kohima",
    image: "koh.jpg",
  },
  "Odisha": {
    name: "Konark Sun Temple",
    location: "Konark",
    image: "kon.png",
  },
  "Punjab": {
    name: "Golden Temple",
    location: "Amritsar",
    image: "amr.webp",
  },
  "Sikkim": {
    name: "Rumtek Monastery",
    location: "Gangtok",
    image: "download.jpeg",
  },
  "Andhra Pradesh": {
    name: "Veerabhadra Temple",
    location: "Lepakshi",
    image: "veer.jpeg",
  },
  "Tripura": {
    name: "Neermahal",
    location: "Melaghar",
    image: "tripura.jpeg",
  },
  "Uttarakhand": {
    name: "Kedarnath Temple",
    location: "Kedarnath",
    image: "uttarakhand.jpg",
  },
  "Andaman and Nicobar Islands": {
    name: "Cellular Jail",
    location: "Port Blair",
    image: "andaman.jpg",
  },
   "Chandigarh": {
    name: "Rock Garden",
    location: "Chandigarh",
    image: "chan.webp",
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    name: "St. Jerome Fort",
    location: "Daman",
    image: "dnhdd.jpeg",
  },
  "Jammu and Kashmir": {
    name: "Shankaracharya Temple",
    location: "Srinagar",
    image: "jk.jpg",
  },
   "Lakshadweep": {
    name: "Kavaratti Mosque",
    location: "Kavaratti",
    image: "lakshadweep.jpeg",
  },
  "Puducherry": {
    name: "Auroville Matrimandir",
    location: "Auroville",
    image: "puducherry.jpeg",
  },

};

const States = () => {
  const [stateInput, setStateInput] = useState("");
  const [numberInput, setNumberInput] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [capital, setCapital] = useState("");
  const [language, setLanguage] = useState("");
  const [showMonumentPrompt, setShowMonumentPrompt] = useState(false);
  const [showMonument, setShowMonument] = useState(false);
  const imageRef = useRef(null);

  const handleStateChange = (e) => {
    const state = e.target.value;
    setStateInput(state);
    setSelectedState(state);
    const foundCapital = capitals[state];
    const formattedState = state
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const foundLanguage = languages[formattedState];
    setCapital(foundCapital || "State not found");
    setLanguage(foundLanguage || "Language not found");
    setShowMonumentPrompt(true);
    setShowMonument(false);
  };

  const handleNumberChange = (e) => {
    const number = parseInt(e.target.value);
    setNumberInput(e.target.value);
    const stateFromNumber = stateMap[number];
    setSelectedState(stateFromNumber || "");
    const foundCapital = capitals[stateFromNumber];
    const foundLanguage = languages[stateFromNumber];
    setCapital(foundCapital || "State not found");
    setLanguage(foundLanguage || "Language not found");
    setShowMonumentPrompt(true);
    setShowMonument(false);
  };

  return (
    <div className="mt-6 p-6 bg-gradient-to-r from-blue-200 via-white to-pink-200 rounded-3xl shadow-2xl text-center text-lg sm:text-xl font-semibold text-purple-900 border-2 border-blue-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-red-500">
        Learn Indian States and Capitals
      </h1>

      <div className="info-box">
        <h2>Enter the name of an Indian state or its corresponding number to learn about its capital and official language!</h2>
      </div>

      <div className="info-box">
        <h2>(Refer to the image below for state numbers)</h2>
      </div>

      <div className="info-box">
        <h2>Enter the state name or number to get its capital and language.</h2>
      </div>
      <div className="mt-6">
        <img src="india.png" alt="India Map" className="w-full max-w-3xl mx-auto rounded-2xl shadow-lg" />
      </div>

      <div className="mt-6">
        <img src="india1.png" alt="India Numbered Map" className="w-full max-w-3xl mx-auto rounded-2xl shadow-lg" />
      </div>

      <div className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Type state name (e.g., Kerala)"
          className="w-full max-w-md px-4 py-3 rounded-2xl shadow-md border border-blue-300 focus:outline-none focus:ring-4 focus:ring-blue-500 text-lg text-blue-900 bg-white"
          value={stateInput}
          onChange={handleStateChange}
        />
        <p className="text-blue-700 text-lg">OR</p>

        <input
          type="number"
          placeholder="Enter number from image"
          className="w-full max-w-md px-4 py-3 rounded-2xl shadow-md border border-green-300 focus:outline-none focus:ring-4 focus:ring-green-500 text-lg text-green-900 bg-white"
          value={numberInput}
          onChange={handleNumberChange}
        />
      </div>
      {selectedState && capital && language && (
        <div className="info-box">
          <h2>State: {selectedState}</h2>
          <p>Capital: {capital}</p>
          <p>Language: {language}</p>
        </div>
      )}

      {selectedState && capital && language && showMonumentPrompt && (
        <div className="mt-4 text center">
          <p className="text-purple-800 font-semibold">Are you interested to know the famous monument from this state?</p>
          <div className="mt-2 space-x-4">
            
            {/* event management */}
            <button
  onClick={() => setShowMonument(true)}    
  className="btn-yes"
>  
  Yes
</button>

<button
// On click event  
//Event management
  onClick={() => {
    setShowMonument(true);
    setTimeout(() => {
      imageRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
  className="btn-no"
>
  No
</button>

          </div>
        </div>
      )}

      // Conditional rendering


      {monuments[selectedState] && showMonument && (
        <div ref={imageRef} className="info-box">
          <h3 className="font-semibold text-lg mb-2">Famous Monument</h3>
          <img
            src={`/${monuments[selectedState].image}`}
            alt={monuments[selectedState].name}
            className="w-60 h-auto rounded-lg shadow-md mx-auto"
          />
          <p className="mt-3">
            <strong>{monuments[selectedState].name}</strong> <br />
            Location: {monuments[selectedState].location}
          </p>
        </div>
      )}
    </div>
  );
};

export default States;
