"use client";

import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    role: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [avatarPreview, setAvatarPreview] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ✅ Fetch user profile
  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/profile")
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            const userData = {
              name: data.data.name || "",
              email: data.data.email || "",
              phone: data.data.phone || "",
              avatar: data.data.avatar || "",
              role: data.data.role || "",
            };
            setForm(userData);
            setAvatarPreview(
              userData.avatar ||
                `https://ui-avatars.com/api/?name=${userData.name}`,
            );
          }
        })
        .catch(() => {
          setMessage("Failed to load profile");
          setMessageType("error");
        })
        .finally(() => setLoading(false));
    }

    if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }
    if (form.phone && !/^\d{10,}$/.test(form.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Phone must be at least 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setAvatarPreview(result);
        setForm({ ...form, avatar: result });
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ Update profile
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSaving(true);
    setMessage("");
    setMessageType("");

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          avatar: form.avatar,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Profile updated successfully");
        setMessageType("success");
        setForm(data.data);
        setAvatarPreview(
          data.data.avatar ||
            `https://ui-avatars.com/api/?name=${data.data.name}`,
        );
      } else {
        setMessage(data.message || "Update failed");
        setMessageType("error");
      }
    } catch (err) {
      setMessage("Something went wrong");
      setMessageType("error");
    }

    setSaving(false);
  };

  // 🔄 Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  // 🔒 Not logged in
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center bg-white rounded-lg shadow-lg p-8 max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Authentication Required
          </h2>
          <p className="text-gray-600">Please login to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Profile</h1>
          <p className="text-gray-600">Update your personal information</p>
        </div>

        {/* Main Card */}
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Alert Messages */}
            {message && (
              <div
                className={`p-4 rounded-lg border-l-4 ${
                  messageType === "success"
                    ? "bg-green-50 border-green-500 text-green-700"
                    : "bg-red-50 border-red-500 text-red-700"
                }`}
              >
                <div className="flex items-center">
                  {messageType === "success" ? (
                    <span className="text-xl mr-3">✓</span>
                  ) : (
                    <span className="text-xl mr-3">✕</span>
                  )}
                  <span className="font-medium">{message}</span>
                </div>
              </div>
            )}

            {/* Avatar Section */}
            <div className="border-b pb-8">
              <label className="text-lg font-semibold text-gray-800 mb-4 block">
                Profile Picture
              </label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* Avatar Preview */}
                <div className="flex-shrink-0">
                  <img
                    src={avatarPreview}
                    alt={form.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-indigo-200 shadow-lg"
                  />
                </div>

                {/* Upload Button */}
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                  >
                    Upload Photo
                  </button>
                  <p className="text-sm text-gray-500 mt-3">
                    JPG, PNG or GIF (Max 5MB)
                  </p>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition duration-200 ${
                    errors.name
                      ? "border-red-500 bg-red-50 focus:border-red-600"
                      : "border-gray-300 focus:border-indigo-500 focus:bg-indigo-50"
                  }`}
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email (Read-only) */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={form.email}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Email cannot be changed
                </p>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition duration-200 ${
                    errors.phone
                      ? "border-red-500 bg-red-50 focus:border-red-600"
                      : "border-gray-300 focus:border-indigo-500 focus:bg-indigo-50"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Role (Read-only) */}
              <div>
                <label
                  htmlFor="role"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Account Type
                </label>
                <div className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 flex items-center">
                  <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                    {form.role || "Patient"}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="border-t pt-8 flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white transition duration-200 ${
                  saving
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg"
                }`}
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⟳</span>
                    Saving...
                  </span>
                ) : (
                  "Save Changes"
                )}
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold text-blue-900 mb-2">Tips</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>
              • Update your profile picture to make your account more personal
            </li>
            <li>
              • Keep your phone number up to date for appointment notifications
            </li>
            <li>• Your email address is unique and cannot be changed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
