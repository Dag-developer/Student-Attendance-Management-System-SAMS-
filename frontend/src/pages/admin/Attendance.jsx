
import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  Clock,
  FileCheck,
  Download,
  ChevronDown,
  Check,
  X,
} from "lucide-react";
import "../../styles/attendance.css";

const initialRecords = [
  { id: 1, studentId: "STU-001", name: "Abebe Kebede", course: "Software Engineering", date: "2027-01-01", status: "Present" },
  { id: 2, studentId: "STU-002", name: "Sara Mohammed", course: "Computer Science", date: "2027-01-01", status: "Absent" },
  { id: 3, studentId: "STU-003", name: "Dawit Tesfaye", course: "Information Technology", date: "2027-01-01", status: "Late" },
  { id: 4, studentId: "STU-004", name: "Meron Bekele", course: "Software Engineering", date: "2027-01-01", status: "Present" },
  { id: 5, studentId: "STU-005", name: "Yohannes Alemu", course: "Computer Science", date: "2027-01-01", status: "Excused" },
  { id: 6, studentId: "STU-006", name: "Hana Girma", course: "Information Technology", date: "2027-01-01", status: "Present" },
  { id: 7, studentId: "STU-007", name: "Mekdes Tadesse", course: "Software Engineering", date: "2027-01-01", status: "Late" },
  { id: 8, studentId: "STU-008", name: "Samuel Bekele", course: "Computer Science", date: "2027-01-01", status: "Present" },
];

const statuses = ["Present", "Absent", "Late", "Excused"];

function Attendance() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [date, setDate] = useState("2027-01-01");
  const [editingId, setEditingId] = useState(null);

  const stats = useMemo(() => ({
    total: records.length,
    present: records.filter(r => r.status === "Present").length,
    absent: records.filter(r => r.status === "Absent").length,
    late: records.filter(r => r.status === "Late").length,
    excused: records.filter(r => r.status === "Excused").length,
  }), [records]);

  const filteredRecords = records.filter(record => {
    const matchesSearch =
      record.name.toLowerCase().includes(search.toLowerCase()) ||
      record.studentId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || record.status === statusFilter;

    const matchesCourse =
      courseFilter === "All" || record.course === courseFilter;

    const matchesDate = record.date === date;

    return matchesSearch && matchesStatus && matchesCourse && matchesDate;
  });

  const updateStatus = (id, status) => {
    setRecords(prev =>
      prev.map(record =>
        record.id === id ? { ...record, status } : record
      )
    );
    setEditingId(null);
  };

  const courses = [...new Set(records.map(record => record.course))];

  const exportCSV = () => {
    const header = ["Student ID", "Name", "Course", "Date", "Status"];
    const rows = filteredRecords.map(r => [
      r.studentId, r.name, r.course, r.date, r.status
    ]);

    const csv = [header, ...rows]
      .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `attendance-${date}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const statCards = [
    { title: "Total Students", value: stats.total, icon: Users, color: "blue" },
    { title: "Present", value: stats.present, icon: UserCheck, color: "green" },
    { title: "Absent", value: stats.absent, icon: UserX, color: "red" },
    { title: "Late", value: stats.late, icon: Clock, color: "orange" },
    { title: "Excused", value: stats.excused, icon: FileCheck, color: "purple" },
  ];

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Track, monitor, and manage student attendance.</p>
        </div>

        <button className="attendance-export" onClick={exportCSV}>
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="attendance-stats">
        {statCards.map(card => {
          const Icon = card.icon;

          return (
            <div className="attendance-stat-card" key={card.title}>
              <div className={`attendance-stat-icon ${card.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <p>{card.title}</p>
                <h2>{card.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="attendance-panel">
        <div className="attendance-panel-header">
          <div>
            <h2>Attendance Records</h2>
            <p>Manage daily student attendance records.</p>
          </div>
          <div className="attendance-date">
            <CalendarDays size={18} />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="attendance-filters">
          <div className="attendance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search student name or ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="attendance-select">
            <select
              value={courseFilter}
              onChange={e => setCourseFilter(e.target.value)}
            >
              <option value="All">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
            <ChevronDown size={16} />
          </div>

          <div className="attendance-select">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="attendance-table-wrapper">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>COURSE</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map(record => (
                <tr key={record.id}>
                  <td>
                    <div className="attendance-student">
                      <div className="attendance-avatar">
                        {record.name.charAt(0)}
                      </div>
                      <strong>{record.name}</strong>
                    </div>
                  </td>
                  <td>{record.studentId}</td>
                  <td>{record.course}</td>
                  <td>{record.date}</td>
                  <td>
                    {editingId === record.id ? (
                      <select
                        className="attendance-edit-select"
                        value={record.status}
                        onChange={e => updateStatus(record.id, e.target.value)}
                        autoFocus
                      >
                        {statuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    ) : (
                      <span className={`attendance-badge ${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="attendance-actions">
                      {editingId === record.id ? (
                        <button
                          title="Cancel editing"
                          onClick={() => setEditingId(null)}
                        >
                          <X size={17} />
                        </button>
                      ) : (
                        <button
                          title="Edit attendance"
                          onClick={() => setEditingId(record.id)}
                        >
                          <FileCheck size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="6" className="attendance-empty">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="attendance-table-footer">
          Showing {filteredRecords.length} of {stats.total} records
        </div>
      </div>
    </div>
  );
}

export default Attendance;
