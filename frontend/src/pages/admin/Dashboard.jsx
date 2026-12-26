
import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const stats = [
  {
    title: "Total Students",
    value: "1,250",
    change: "+12% this month",
    icon: Users,
    color: "#4f46e5",
  },
  {
    title: "Total Teachers",
    value: "48",
    change: "+4% this month",
    icon: GraduationCap,
    color: "#0ea5e9",
  },
  {
    title: "Total Courses",
    value: "32",
    change: "+6% this month",
    icon: BookOpen,
    color: "#16a36a",
  },
  {
    title: "Attendance Rate",
    value: "87.5%",
    change: "+3.2% this month",
    icon: TrendingUp,
    color: "#f59e0b",
  },
];

const attendanceData = [
  { day: "Mon", attendance: 85 },
  { day: "Tue", attendance: 92 },
  { day: "Wed", attendance: 78 },
  { day: "Thu", attendance: 95 },
  { day: "Fri", attendance: 88 },
  { day: "Sat", attendance: 96 },
  { day: "Sun", attendance: 90 },
];

const recentAttendance = [
  {
    id: 1,
    student: "Abebe Kebede",
    course: "Software Engineering",
    date: "Dec 25, 2026",
    status: "Present",
  },
  {
    id: 2,
    student: "Sara Ahmed",
    course: "Database Systems",
    date: "Dec 25, 2026",
    status: "Absent",
  },
  {
    id: 3,
    student: "Dawit Tesfaye",
    course: "Web Development",
    date: "Dec 25, 2026",
    status: "Late",
  },
  {
    id: 4,
    student: "Meron Bekele",
    course: "Computer Networks",
    date: "Dec 25, 2026",
    status: "Present",
  },
];

function AdminDashboard() {
  return (
    <div className="page-container">
      <div className="dashboard-heading">
        <div>
          <h1>Administrator Dashboard</h1>
          <p>Welcome back! Here is your attendance overview.</p>
        </div>
        <span className="dashboard-date">Academic Year 2026</span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-content">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.change}</span>
              </div>

              <div
                className="stat-card-icon"
                style={{ backgroundColor: stat.color }}
              >
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="attendance-chart">
        <h3>Attendance Overview</h3>
        <p>Weekly student attendance percentage</p>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="attendance"
              stroke="#4f46e5"
              fill="#4f46e5"
              fillOpacity={0.12}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="attendance-chart">
        <h3>Recent Attendance</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentAttendance.map((record) => (
                <tr key={record.id}>
                  <td>{record.student}</td>
                  <td>{record.course}</td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`status ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
