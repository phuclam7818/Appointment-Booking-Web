"use client";

import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import DoctorCard from "@/components/DoctorCard";
import FilterBar from "@/components/FilterBar";
import DoctorSearchBar from "@/components/DoctorSearchBar";
import Pagination from "@/components/Pagination";

function DoctorsContent() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [minRating, setMinRating] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const res = await fetch("/api/specialties");
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setSpecialties(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSpecialties();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSpecialty, searchParams, minRating, availableOnly, selectedDays, selectedTimeOfDay]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        params.append("page", currentPage.toString());
        if (selectedSpecialty !== "All" && selectedSpecialty !== "") {
          params.append("specialty", selectedSpecialty);
        }
        const nameQuery = searchParams.get("name") || searchParams.get("search");
        if (nameQuery) params.append("search", nameQuery);
        if (minRating) params.append("rating", minRating);
        if (availableOnly) params.append("available", "true");
        if (selectedDays.length > 0) {
          params.append("days", selectedDays.join(","));
        }
        if (selectedTimeOfDay) {
          params.append("timeOfDay", selectedTimeOfDay);
        }
        const res = await fetch(`/api/doctors?${params.toString()}`);
        const data = await res.json();
        if (data.success) {
          setDoctors(data.data);
          setTotalPages(data.pagination.pages);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [selectedSpecialty, searchParams, minRating, availableOnly, currentPage, selectedDays, selectedTimeOfDay]);

  const handleClearFilters = () => {
    setSelectedSpecialty("All");
    setMinRating("");
    setAvailableOnly(false);
    setSelectedDays([]);
    setSelectedTimeOfDay("");
    setCurrentPage(1);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Find Your Doctor</h1>
      <DoctorSearchBar />
      <FilterBar
        specialties={specialties}
        selectedSpecialty={selectedSpecialty}
        onSpecialtySelect={setSelectedSpecialty}
        minRating={minRating}
        onRatingChange={setMinRating}
        selectedDays={selectedDays}
        onDaysChange={setSelectedDays}
        selectedTimeOfDay={selectedTimeOfDay}
        onTimeChange={setSelectedTimeOfDay}
        onClearFilters={handleClearFilters}
        availableOnly={availableOnly}
        onAvailableOnlyChange={setAvailableOnly}
      />
      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl">
          <p className="text-gray-500">No doctors found matching your search.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((d) => (
              <DoctorCard
                key={d._id}
                doctor={d}
                selectedDays={selectedDays}
                selectedTimeOfDay={selectedTimeOfDay}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
            loading={loading}
          />
        </>
      )}
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <DoctorsContent />
    </Suspense>
  );
}
