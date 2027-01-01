
import { useMemo, useState } from "react";
import {
  BarChart3,
  Users,
  UserCheck,
  UserX,
  Clock,
  Download,
  Search,
  CalendarDays,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "../../styles/reports.css";

const initialRecords = [
  { id: 1, name: "Abebe Kebede", studentId: "STU-001", course: "Software Engineering", present: 22, absent: 2, late: 1, excused: 0 },
  { id: 2, name: "Sara Mohammed", studentId: "STU-002", course: "Computer Science", present: 19, absent: 5, late: 1, excused: 0 },
  { id: 3, name: "Dawit Tesfaye", studentId: "STU-003", course: "Information Technology", present: 21, absent: 2, late: 2, excused: 0 },
  { id: 4, name: "Meron Bekele", studentId: "STU-004", course: "Software Engineering", present: 24, absent: 0, late: 1, excused: 0 },
  { id: 5, name: "Yohannes Alemu", studentId: "STU-005", course: "Computer Science", present: 17, absent: 6, late: 1, excused: 1 },
  { id: 6, name: "Hana Girma", studentId: "STU-006", course: "Information Technology", present: 23, absent: 1, late: 1, excused: 0 },
];

const monthlyData = [
  { month: "Aug", present: 72, absent: 18 },
  { month: "Sep", present: 81, absent: 12 },
  { month: "Oct", present: 76, absent: 16 },
  { month: "Nov", present: 88, absent: 9 },
  { month: "Dec", present: 84, absent: 11 },
  { month: "Jan", present: 91, absent: 6 },
];

const COLORS = ["#16a36a", "#dc4545", "#e58b20", "#8b5cf6"];

function Reports() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [minimumAttendance, setMinimumAttendance] = useState(75);

  const getTotal = record =>
    record.present + record.absent + record.late + record.excused;

  const getPercentage = record => {
    const total = getTotal(record);
    if (!total) return 0;
    return Math.round(
      ((record.present + record.late) / total) * 100
    );
  };

  const filteredRecords = useMemo(() => {
    const term = search.toLowerCase();

    return records.filter(record => {
      const matchesSearch =
        record.name.toLowerCase().includes(term) ||
        record.studentId.toLowerCase().includes(term);

      const matchesCourse =
        courseFilter === "All" || record.course === courseFilter;

      return matchesSearch && matchesCourse;
    });
  }, [records, search, courseFilter]);

  const totals = records.reduce(
    (acc, record) => {
      acc.present += record.present;
      acc.absent += record.absent;
      acc.late += record.late;
      acc.excused += record.excused;
      return acc;
    },
    { present: 0, absent: 0, late: 0, excused: 0 }
  );

  const totalSessions =
    totals.present + totals.absent + totals.late + totals.excused;

  const attendanceRate = totalSessions
    ? Math.round(((totals.present + totals.late) / totalSessions) * 100)
    : 0;

  const belowThreshold = records.filter(
    record => getPercentage(record) < minimumAttendance
  ).length;

  const pieData = [
    { name: "Present", value: totals.present },
    { name: "Absent", value: totals.absent },
    { name: "Late", value: totals.late },
    { name: "Excused", value: totals.excused },
  ];

  const courses = [...new Set(records.map(record => record.course))];

  const exportCSV = () => {
    const header = [
      "Student ID",
      "Student Name",
      "Course",
      "Present",
      "Absent",
      "Late",
      "Excused",
      "Attendance Percentage",
    ];

    const rows = filteredRecords.map(record => [
      record.studentId,
      record.name,
      record.course,
      record.present,
      record.absent,
      record.late,
      record.excused,
      `${getPercentage(record)}%`,
    ]);

    const csv = [header, ...rows]
      .map(row =>
        row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sams-attendance-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const statCards = [
    { title: "Total Students", value: records.length, icon: Users, color: "blue" },
    { title: "Attendance Rate", value: `${attendanceRate}%`, icon: UserCheck, color: "green" },
    { title: "Absent Sessions", value: totals.absent, icon: UserX, color: "red" },
    { title: "Late Sessions", value: totals.late, icon: Clock, color: "orange" },
  ];

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Monitor student attendance and academic participation.</p>
        </div>

        <button className="reports-export-btn" onClick={exportCSV}>
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="reports-stats">
        {statCards.map(card => {
          const Icon = card.icon;

          return (
            <div className="report-stat-card" key={card.title}>
              <div className={`report-stat-icon ${card.color}`}>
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

      <div className="reports-chart-grid">
        <div className="report-chart-card">
          <div className="report-chart-header">
            <div>
              <h2>Attendance Trends</h2>
              <p>Monthly attendance overview</p>
            </div>
            <TrendingUp size={21} />
          </div>

          <div className="report-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="present"
                  name="Present"
                  fill="#2563eb"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="absent"
                  name="Absent"
                  fill="#f87171"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="report-chart-card">
          <div className="report-chart-header">
            <div>
              <h2>Attendance Distribution</h2>
              <p>Overall attendance breakdown</p>
            </div>
          </div>

          <div className="report-pie-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="report-threshold-card">
        <div>
          <h2>Attendance Requirement</h2>
          <p>Set the minimum attendance percentage required.</p>
        </div>

        <div className="threshold-control">
          <input
            type="number"
            min="0"
            max="100"
            value={minimumAttendance}
            onChange={event =>
              setMinimumAttendance(
                Math.max(0, Math.min(100, Number(event.target.value)))
              )
            }
          />
          <span>% minimum</span>
        </div>
      </div>

      <div className="reports-panel">
        <div className="reports-panel-header">
          <div>
            <h2>Student Attendance Report</h2>
            <p>
              {belowThreshold} students are below the {minimumAttendance}% threshold.
            </p>
          </div>
        </div>

        <div className="reports-filters">
          <div className="report-search">
            <Search size={18} />
            <input
              placeholder="Search student..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>

          <select
            value={courseFilter}
            onChange={event => setCourseFilter(event.target.value)}
          >
            <option value="All">All Courses</option>
            {courses.map(course => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>COURSE</th>
                <th>PRESENT</th>
                <th>ABSENT</th>
                <th>LATE</th>
                <th>ATTENDANCE</th>
                <th>RESULT</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map(record => {
                const percentage = getPercentage(record);
                const isEligible = percentage >= minimumAttendance;

                return (
                  <tr key={record.id}>
                    <td>
                      <div className="report-student">
                        <div className="report-avatar">
                          {record.name.charAt(0)}
                        </div>
                        <div>
                          <strong>{record.name}</strong>
                          <span>{record.studentId}</span>
                        </div>
                      </div>
                    </td>

                    <td>{record.course}</td>
                    <td>{record.present}</td>
                    <td>{record.absent}</td>
                    <td>{record.late}</td>

                    <td>
                      <div className="report-progress">
                        <div className="report-progress-track">
                          <div
                            className={`report-progress-fill ${
                              isEligible ? "eligible" : "low"
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <strong>{percentage}%</strong>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`report-result ${
                          isEligible ? "eligible" : "low"
                        }`}
                      >
                        {isEligible ? "Eligible" : "Below threshold"}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="7" className="report-empty">
                    No matching student records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="reports-footer">
          Showing {filteredRecords.length} of {records.length} students
        </div>
      </div>
    </div>
  );
}

export default Reports;
