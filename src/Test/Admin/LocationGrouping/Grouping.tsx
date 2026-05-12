import { useState } from "react";
import './Style/Group.css';

type SubLocalityMap = Record<string, string[]>;

type Group = {
  title: string;
  city: string;
  categories: string[];
  sublocalities: string[];
};

export const Grouping = () => {

    
  const categories = [
    "Maid",
    "Carpenter",
    "Electrician",
    "Plumber",
    "Painter",
    "Driver",
    "Cook",
    "Gardener",
    "AC Technician",
    "Home Tutor"
  ];

  const cities = ["Guwahati", "Shillong"];

  const subLocalities: SubLocalityMap = {
    Guwahati: [
      "Ganeshguri","Dispur","Beltola","Six Mile","Zoo Road","Paltan Bazar",
      "Fancy Bazar","Pan Bazar","Maligaon","Jalukbari","Khanapara","Basistha",
      "Hatigaon","Survey","Christian Basti","Ulubari","Bharalumukh","Athgaon",
      "Uzan Bazar","Chandmari","Silpukhuri","Rehabari","Bamunimaidan","Noonmati",
      "Narengi","Satgaon","Garchuk","Lokhra","Kalapahar","Fatasil Ambari",
      "Fatasil Hills","Santipur","Birubari","Kahilipara","Rukminigaon",
      "Wireless","Anil Nagar","Ambikagirinagar","Bhangagarh","Dighalipukhuri",
      "Lachit Nagar","Rajgarh","Geetanagar","Nabin Nagar","Pub Sarania",
      "West Jyotinagar","East Jyotinagar","Borbari","Azara"
    ],
    Shillong: ["Police Bazar", "Laitumkhrah"],
  };

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [city, setCity] = useState<string>("");
  const [selectedSubs, setSelectedSubs] = useState<string[]>([]);
  const [title, setTitle] = useState<string>("");
 const [groups, setGroups] = useState<Group[]>([
  {
    title: "Nearby Ganeshguri",
    city: "Guwahati",
    categories: ["Maid"],
    sublocalities: ["Ganeshguri", "Dispur", "Zoo Road"],
  },
  {
    title: "Beltola Area Helpers",
    city: "Guwahati",
    categories: ["Carpenter"],
    sublocalities: ["Beltola", "Six Mile", "Hatigaon"],
  },
  {
    title: "Central Guwahati Electricians",
    city: "Guwahati",
    categories: ["Electrician"],
    sublocalities: ["Paltan Bazar", "Pan Bazar", "Fancy Bazar"],
  },
  {
    title: "Plumbers near Khanapara",
    city: "Guwahati",
    categories: ["Plumber"],
    sublocalities: ["Khanapara", "Basistha"],
  },
  {
    title: "Shillong City Services",
    city: "Shillong",
    categories: ["Maid"],
    sublocalities: ["Police Bazar", "Laitumkhrah"],
  },
]);

  const handleCategoryToggle = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleToggle = (sub: string) => {
    if (selectedSubs.includes(sub)) {
      setSelectedSubs(selectedSubs.filter((s) => s !== sub));
    } else {
      if (selectedSubs.length >= 5) return;
      setSelectedSubs([...selectedSubs, sub]);
    }
  };

  const handleCreate = () => {
    if (!title.trim() || !city || selectedSubs.length === 0 || selectedCategories.length === 0) return;

    const newGroup: Group = {
      title,
      city,
      categories: selectedCategories,
      sublocalities: selectedSubs,
    };

    setGroups([newGroup, ...groups]);

    setTitle("");
    setSelectedSubs([]);
  };

  const currentSubs = subLocalities[city] ?? [];

 return (
    <div className="grp-container">
        <h1 className="grp-title">Grouping</h1>

        {/* Category */}
        <label className="grp-label">Select categories</label>
        <div className="grp-sublist">
          {categories.map((cat, i) => (
            <label key={i} className="grp-subitem">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => handleCategoryToggle(cat)}
              />
              {cat}
            </label>
          ))}
        </div>

        <div className="grp-selected grp-view">
          <strong>Selected Categories:</strong>{" "}
          {selectedCategories.length ? selectedCategories.join(", ") : "None"}
        </div>

        {/* City */}
        <div className="grp-section">
        <select
            className="grp-input"
            value={city}
            onChange={(e) => {
            setCity(e.target.value);
            setSelectedSubs([]);
            }}
        >
            <option value="">Select city</option>
            {cities.map((c, i) => (
            <option key={i}>{c}</option>
            ))}
        </select>
        </div>

        {/* Title */}
        <label className="grp-label">Give your group a title</label>
        <div className="grp-section">
        <input
            className="grp-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Nearby Ganeshguri"
        />
        </div>

        {/* Sublocalities */}
        <label className="grp-label">
        Select nearby locations to create a group
        </label>
        <div className="grp-sublist">
        {currentSubs.map((sub, i) => (
            <label key={i} className="grp-subitem">
            <input
                type="checkbox"
                checked={selectedSubs.includes(sub)}
                disabled={
                !selectedSubs.includes(sub) && selectedSubs.length >= 5
                }
                onChange={() => handleToggle(sub)}
            />
            {sub}
            </label>
        ))}
        </div>

        {/* Selected preview */}
        <div className="grp-selected">
        <strong>Selected:</strong>{" "}
        {selectedSubs.length ? selectedSubs.join(", ") : "None"}
        </div>

        {/* Button */}
        <button className="grp-btn" onClick={handleCreate}>
        Create Group
        </button>

        {/* Groups list */}
        <div className="grp-list">
        {groups.slice(0, 5).map((g, i) => (
            <div key={i} className="grp-card">
            <div className="grp-card-title">{g.title}</div>

            <div className="grp-card-meta">
                <span><strong>City:</strong> {g.city}</span> |{" "}
                <span><strong>Category:</strong> {g.categories.join(", ")}</span>
            </div>

            <div className="grp-card-areas">
                <strong>Areas:</strong>
                <ul>
                {g.sublocalities.map((s, idx) => (
                    <li key={idx}>{s}</li>
                ))}
                </ul>
            </div>
            </div>
        ))}
        </div>
    </div>
  );
};