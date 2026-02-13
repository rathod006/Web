"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Utensils, Film, Coffee, Calendar, MapPin } from "lucide-react";

/* -------------------------
   Types & Options
   ------------------------- */
type Option = { id: string; label: string; icon: string };

const dateOptions = {
  locations: [
    { id: "bayleaf", label: "Bayleaf Cafe", icon: "☕️" },
    { id: "fable", label: "Fable", icon: "🍽️" },
    { id: "third_wave", label: "Third Wave", icon: "🌊" },
    { id: "earth_cafe", label: "Earth Cafe", icon: "🌿" }
  ] as Option[],
  food: [
    { id: "chinese", label: "Chinese", icon: "🍜" },
    { id: "indian", label: "Indian", icon: "🍛" },
    { id: "just_coffee", label: "Just Coffee", icon: "☕️" },
    { id: "other", label: "Something else", icon: "✍️" }
  ] as Option[],
  dessert: [
    { id: "chocolate_mousse", label: "Chocolate mousse", icon: "🍫" },
    { id: "waffle", label: "Waffle", icon: "🧇" },
    { id: "icecream", label: "Ice Cream", icon: "🍦" },
    { id: "pastry", label: "Pastry", icon: "🧁" }
  ] as Option[]
};

const dates = Array.from({ length: 9 }, (_, i) => {
  const d = i + 6;
  return `Feb ${d}`;
});

/* -------------------------
   Component
   ------------------------- */
export default function DatePlanner() {
  const [selections, setSelections] = useState<{
    location: string | null;
    food: string | null;
    dessert: string | null;
    date: string | null;
    otherFoodText?: string;
  }>({
    location: null,
    food: null,
    dessert: null,
    date: null,
    otherFoodText: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const isDateSelected = Boolean(selections.date);

  const handleSelect = (category: "location" | "food" | "dessert" | "date", id: string | null) => {
    setSelections((prev) => ({
      ...prev,
      [category]: id
    }));

    // clear otherFoodText when food changed away from 'other'
    if (category === "food" && id !== "other") {
      setSelections((prev) => ({ ...prev, otherFoodText: "" }));
    }
  };

  const handleOtherFoodText = (text: string) => {
    setSelections((prev) => ({ ...prev, otherFoodText: text }));
  };

  /* Prepare chosen food label */
  const getChosenFoodLabel = () =>
    selections.food === "other"
      ? selections.otherFoodText || "Something else"
      : dateOptions.food.find((f) => f.id === selections.food)?.label;

  /* -------------------------
     Send summary email (on initial "Let's Do It!")
     ------------------------- */
  const handleSubmit = async () => {
    if (!selections.date) {
      alert("Please choose a date first! ❤️");
      return;
    }
    if (!selections.location || !selections.food || !selections.dessert) {
      alert("Please pick one from each category (where, food, dessert). ❤️");
      return;
    }
    if (selections.food === "other" && !selections.otherFoodText?.trim()) {
      alert("You chose 'Something else' — please type what you'd like to eat. ❤️");
      return;
    }

    const payload = {
      type: "summary",
      date: selections.date,
      location: dateOptions.locations.find((l) => l.id === selections.location)?.label,
      food: getChosenFoodLabel(),
      dessert: dateOptions.dessert.find((d) => d.id === selections.dessert)?.label,
      suggestion: "" // initial summary has no suggestion yet
    };

    try {
      setSending(true);
      const res = await fetch("/api/send-date", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Email failed");
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong sending the email. Please try again.");
    } finally {
      setSending(false);
    }
  };

  /* -------------------------
     Send suggestion (after summary is visible)
     This will email the suggestion to the same address (and include the summary context)
     ------------------------- */
  const submitSuggestion = async () => {
    if (!suggestion.trim()) {
      alert("Please type a suggestion before sending.");
      return;
    }

    const payload = {
      type: "suggestion",
      date: selections.date,
      location: dateOptions.locations.find((l) => l.id === selections.location)?.label,
      food: getChosenFoodLabel(),
      dessert: dateOptions.dessert.find((d) => d.id === selections.dessert)?.label,
      suggestion: suggestion.trim()
    };

    try {
      setSending(true);
      const res = await fetch("/api/send-date", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Suggestion sending failed");
      setSuggestionSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Couldn't send suggestion. Try again later.");
    } finally {
      setSending(false);
    }
  };

  /* -------------------------
     Summary (after submit)
     ------------------------- */
  if (submitted) {
    const chosenFood = getChosenFoodLabel();

    return (
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md mx-auto bg-pink-50 p-8 rounded-3xl shadow-2xl text-center relative"
      >
        <h3 className="text-3xl font-bold text-pink-700 mb-4 font-serif">It's a Date! 📅</h3>

        <div className="bg-white p-6 rounded-2xl mb-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-pink-100 pb-2">
            <span className="text-gray-500">Date</span>
            <strong className="text-pink-700 text-lg">{selections.date}</strong>
          </div>

          <div className="flex justify-between items-center border-b border-pink-100 pb-2">
            <span className="text-gray-500">Where</span>
            <strong className="text-pink-700 text-lg">
              {dateOptions.locations.find((l) => l.id === selections.location)?.label}
            </strong>
          </div>

          <div className="flex justify-between items-center border-b border-pink-100 pb-2">
            <span className="text-gray-500">What you'll eat</span>
            <strong className="text-pink-700 text-lg">{chosenFood}</strong>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-500">Dessert</span>
            <strong className="text-pink-700 text-lg">
              {dateOptions.dessert.find((d) => d.id === selections.dessert)?.label}
            </strong>
          </div>
        </div>

        <p className="text-lg text-gray-600 mb-6">I can't wait! ❤️</p>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-left text-sm text-gray-600 mb-2 font-medium">Any more Suggestion?</label>

          {!suggestionSubmitted ? (
            <>
              <textarea
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Type other ideas, feedback, or what else you'd like to do..."
                className="w-full p-3 rounded-lg border border-gray-200 resize-y min-h-[80px] focus:outline-none focus:ring-2 focus:ring-pink-200"
                disabled={sending}
              />
              <div className="mt-3 flex justify-between items-center gap-3">
                <div className="text-left text-sm text-gray-500">We'll email this suggestion too.</div>
                <button
                  onClick={submitSuggestion}
                  className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-2 px-4 rounded-full shadow-md hover:shadow-lg"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send Suggestion"}
                </button>
              </div>
            </>
          ) : (
            <div className="p-3 text-green-700 font-medium">Thanks — suggestion received! 💌</div>
          )}
        </div>
      </motion.div>
    );
  }

  /* -------------------------
     Main form (not submitted yet)
     ------------------------- */
  return (
    <div className="relative w-full max-w-4xl mx-auto p-8 rounded-[32px] shadow-2xl border border-pink-200">
      {/* Pink Glow Background */}
      <div className="absolute -inset-2 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 rounded-[36px] blur-3xl opacity-30 -z-10" />

      <div className="relative z-10 bg-pink-50/95 backdrop-blur-sm rounded-[28px] p-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-pink-700 mb-10 font-serif">
          Let's plan Our Perfect Date
        </h2>

        {/* Date selector - must choose first */}
        <div className="mb-8">
          <h3 className="flex items-center justify-center gap-2 text-xl font-bold text-pink-600 mb-4">
            <Calendar className="w-6 h-6" /> When are we going?
          </h3>
          <div className="flex justify-center">
            <select
              className="w-full max-w-xs p-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none bg-white text-pink-700 font-semibold text-lg"
              onChange={(e) => handleSelect("date", e.target.value || null)}
              defaultValue=""
            >
              <option value="" disabled>
                Select a date...
              </option>
              {dates.map((date) => (
                <option key={date} value={date}>
                  {date}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Where should we go? */}
        <div className="mb-8">
          <h3 className="flex items-center justify-center gap-2 text-xl font-bold text-pink-600 mb-4">
            <MapPin className="w-6 h-6" /> Where should we go?
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dateOptions.locations.map((option) => (
              <OptionCard
                key={option.id}
                option={option}
                isSelected={selections.location === option.id}
                onClick={() => isDateSelected && handleSelect("location", option.id)}
                disabled={!isDateSelected}
              />
            ))}
          </div>
          {!isDateSelected && <p className="text-sm text-center text-gray-500 mt-3">Select a date first to pick a place.</p>}
        </div>

        {/* What do you wanna eat (except me)? */}
        <div className="mb-8">
          <h3 className="flex items-center justify-center gap-2 text-xl font-bold text-pink-600 mb-4">
            <Utensils className="w-6 h-6" /> What do you wanna eat (except me)?
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dateOptions.food.map((option) => (
              <OptionCard
                key={option.id}
                option={option}
                isSelected={selections.food === option.id}
                onClick={() => isDateSelected && handleSelect("food", option.id)}
                disabled={!isDateSelected}
              />
            ))}
          </div>

          {/* if 'other' selected, show input */}
          {selections.food === "other" && isDateSelected && (
            <div className="mt-4 max-w-lg mx-auto">
              <input
                value={selections.otherFoodText}
                onChange={(e) => handleOtherFoodText(e.target.value)}
                placeholder="Type what you'd like to eat..."
                className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-200 bg-white"
              />
            </div>
          )}
        </div>

        {/* Desserts */}
        <div className="mb-8">
          <h3 className="flex items-center justify-center gap-2 text-xl font-bold text-pink-600 mb-4">
            <Coffee className="w-6 h-6" /> What about Desserts?
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dateOptions.dessert.map((option) => (
              <OptionCard
                key={option.id}
                option={option}
                isSelected={selections.dessert === option.id}
                onClick={() => isDateSelected && handleSelect("dessert", option.id)}
                disabled={!isDateSelected}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-6">
          <motion.button
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:shadow-2xl transition-shadow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={sending}
          >
            {sending ? "Sending..." : "Let's Do It! 💌"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   OptionCard component
   ------------------------- */
function OptionCard({
  option,
  isSelected,
  onClick,
  disabled
}: {
  option: Option;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.div
      className={`
        relative flex flex-col items-center gap-2 p-4 rounded-2xl cursor-pointer border-2 transition-all text-center
        ${isSelected ? "bg-white border-pink-400 shadow-lg" : "bg-white border-gray-100 hover:border-pink-200"}
        ${disabled ? "opacity-40 pointer-events-none" : "hover:shadow-sm"}
      `}
      onClick={onClick}
      whileHover={disabled ? {} : { y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="text-4xl mb-1">{option.icon}</div>
      <div className={`font-semibold ${isSelected ? "text-pink-700" : "text-gray-700"}`}>{option.label}</div>
      {isSelected && (
        <div className="absolute -top-2 -right-2 bg-pink-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
          <Check size={12} />
        </div>
      )}
    </motion.div>
  );
}
