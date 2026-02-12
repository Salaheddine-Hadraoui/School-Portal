import { useMemo, useState } from "react";
import { Calendar, FileText } from "lucide-react";
import { useSelector } from "react-redux";
import Loader from "../Loader";
import SearchSelect from "../components/SearchSelect";
import {
  DownloadBtn,
  GetAccesCardToast,
  handleDownloading,
} from "./LessonsPage";
import SearchInput from "../components/SearchInput";

export default function SchedulePage() {
  const { user } = useSelector((state) => state.authUser);
  const { schedules, loading } = useSelector((state) => state.SchedulesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilier, setSelectedFilier] = useState("all");

  const filiers = useMemo(() => {
    return ["all", ...new Set(schedules.map((s) => s.filiers?.name))];
  }, [schedules]);

  const filteredSchedules = useMemo(() => {
    return schedules.filter((sch) => {
      const matchSearch = sch.filiers?.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchFilier =
        selectedFilier === "all" || sch.filiers?.name === selectedFilier;
      return matchSearch && matchFilier;
    });
  }, [schedules, searchTerm, selectedFilier]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {!user && <GetAccesCardToast />}
      <div className="mx-auto px-8 sm:px-6 lg:px-8">
        <h1
          className="md:first-letter:text-[2em] md:text-[4.5em] text-6xl transition-[font-size]
         duration-150 font-bold text-[var(--primary)] mb-4"
        >
          Planning
        </h1>

        <div className="bg-white rounded-xl shadow-md px-6 py-3 mb-8">
          <div className="grid gap-6 md:grid-cols-3">
            <SearchInput
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <SearchSelect
              modules={filiers}
              selectedModule={selectedFilier}
              setSelectedModule={setSelectedFilier}
            />
          </div>
        </div>
      </div>
      <section className="px-8 py-4">
        {loading ? (
          <div className="h-[20vh] relative">
            <Loader />
          </div>
        ) : (
          <div
            className="grid gap-8 
              sm:grid-cols-1 
              md:grid-cols-2 
              lg:grid-cols-3 
              xl:grid-cols-4 
              py-8 relative"
          >
            {filteredSchedules.map((schedule) => (
              <div
                key={schedule.id}
                className="rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="bg-indigo-700 text-white px-4 py-3 rounded-t-xl flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-white" />
                  <span className="font-semibold text-base">
                    Emploi du Temps
                  </span>
                </div>

                <div className="p-5 relative">
                  <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#4f46e50.8px,transparent_1px),linear-gradient(to_bottom,#4f46e5_1px,transparent_1px)] bg-[size:12px_12px] pointer-events-none" />

                  <div className="relative">
                    <div className="flex items-center mb-3">
                      <FileText className="h-6 w-6 text-indigo-700 mr-2" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        {schedule.filiers?.name}
                      </h3>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">
                      {schedule.filiers?.description}
                    </p>

                    <div className="flex items-center justify-end">
                      <DownloadBtn
                        text="Voir le Fichier"
                        onClick={() => handleDownloading(schedule.schedule_pdf)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
