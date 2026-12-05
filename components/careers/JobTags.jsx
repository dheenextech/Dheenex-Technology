import { Briefcase, Clock, GraduationCap, MapPin } from "lucide-react";

/** Small grey chips under a job title: type, work mode, location, experience. */
export default function JobTags({ job, className = "" }) {
  const tags = [
    [Briefcase, job.employmentType],
    [Clock, job.workMode],
    [MapPin, job.location],
    [GraduationCap, job.experience],
  ].filter(([, v]) => v);
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map(([Icon, v]) => (
        <li key={v} className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
          <Icon className="w-4 h-4 text-gray-500" aria-hidden="true" /> {v}
        </li>
      ))}
    </ul>
  );
}
