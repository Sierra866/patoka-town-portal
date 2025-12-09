import {
  AlertTriangle,
  FileText,
  Video,
  FileArchive,
  Wrench,
  Calendar,
  FileCheck,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-10">

      {/* FEATURED AREAS */}
      <section className="px-4 md:px-0 max-w-6xl mx-auto grid gap-12 md:grid-cols-3">

        {/* ALERTS */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="text-xl font-semibold text-blue-900">
              Alerts & Notices
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            View emergency alerts, boil advisories, street closures, and public communications.
          </p>
          <a
            href="/alerts"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Alerts →
          </a>
        </div>

        {/* ORDINANCES */}

           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold text-blue-900">
              Meeting Calendar
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            View upcoming town council meetings and work sessions.
          </p>
          <a
            href="/calendar"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Calendar →
          </a>
        </div>
       

        {/* PAST MEETINGS */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="w-5 h-5 text-gray-700" />
            <h3 className="text-xl font-semibold text-blue-900">
              Utilities & Services
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            Water, sewer, trash, billing contacts, and emergency support.
          </p>
          <a
            href="/utilities"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Services →
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <Video className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold text-blue-900">
              Recorded Meetings Archive
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            Watch previous council meetings and archived video sessions.
          </p>
          <a
            href="/meetings"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Meetings →
          </a>
        </div>

        {/* MINUTES ARCHIVE */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <FileArchive className="w-5 h-5 text-green-700" />
            <h3 className="text-xl font-semibold text-blue-900">
              Minutes Archive
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            Access approved meeting minutes and official documentation.
          </p>
          <a
            href="/minutes"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Minutes →
          </a>
        </div>

        {/* UTILITIES & SERVICES */}
     
        {/* MEETING CALENDAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold text-blue-900">
              Town Ordinances
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            Browse adopted town ordinances by topic and legislative date.
          </p>
          <a
            href="/ordinances"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            Explore Ordinances →
          </a>
        </div>

        {/* FORMS & PERMITS */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 hover:shadow-md transition">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-5 h-5 text-blue-800" />
            <h3 className="text-xl font-semibold text-blue-900">
              Forms & Permits
            </h3>
          </div>

          <p className="text-gray-600 text-md leading-relaxed mb-4">
            Download town forms such as permits, applications, and requests.
          </p>
          <a
            href="/forms"
            className="text-md font-medium text-blue-800 hover:text-blue-900 hover:underline"
          >
            View Forms →
          </a>
        </div>

      </section>

    </div>
  );
}
