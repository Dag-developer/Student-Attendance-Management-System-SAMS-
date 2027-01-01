
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  Filter,
  Mail,
  Hash,
  Building2,
  CalendarDays,
} from "lucide-react";
import "../../styles/students.css";

const initialStudents = [
  {
    id: "STU-001",
    name: "Abebe Kebede",
    email: "abebe@example.com",
    department: "Software Engineering",
    year: "3rd Year",
    status: "Active",
  },
  {
    id: "STU-002",
    name: "Sara Mohammed",
    email: "sara@example.com",
    department: "Computer Science",
    year: "2nd Year",
    status: "Active",
  },
  {
    id: "STU-003",
    name: "Dawit Tesfaye",
    email: "dawit@example.com",
    department: "Information Technology",
    year: "4th Year",
    status: "Inactive",
  },
  {
    id: "STU-004",
    name: "Meron Bekele",
    email: "meron@example.com",
    department: "Software Engineering",
    year: "1st Year",
    status: "Active",
  },
  {
    id: "STU-005",
    name: "Yohannes Alemu",
    email: "yohannes@example.com",
    department: "Computer Science",
    year: "3rd Year",
    status: "Active",
  },
  {
    id: "STU-006",
    name: "Hana Girma",
    email: "hana@example.com",
    department: "Information Technology",
    year: "2nd Year",
    status: "Inactive",
  },
];

const emptyForm = {
  id: "",
  name: "",
  email: "",
  department: "",
  year: "1st Year",
  status: "Active",
};

function Students() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveCount = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || student.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter]);

  const openAddModal = () => {
    setEditingStudent(null);
    setForm({
      ...emptyForm,
      id: `STU-${String(students.length + 1).padStart(3, "0")}`,
    });
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student.id);
    setForm({ ...student });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingStudent) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editingStudent
            ? { ...form }
            : student
        )
      );
    } else {
      setStudents((previous) => [...previous, { ...form }]);
    }

    closeModal();
  };

  const deleteStudent = (studentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmed) {
      setStudents((previous) =>
        previous.filter((student) => student.id !== studentId)
      );
    }
  };

  return (
    <div className="students-page">
      {/* Page heading */}
      <div className="students-header">
        <div>
          <span className="students-breadcrumb">
            Administration / Students
          </span>
          <h1>Students Management</h1>
          <p>
            Manage student records, enrollment and student information.
          </p>
        </div>

        <button className="add-student-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {/* Statistics */}
      <div className="student-stats-grid">
        <div className="student-stat-card">
          <div className="student-stat-icon blue">
            <Users size={22} />
          </div>
          <div>
            <span>Total Students</span>
            <h2>{students.length}</h2>
            <small>Registered students</small>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Active Students</span>
            <h2>{activeCount}</h2>
            <small>Currently enrolled</small>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon orange">
            <UserX size={22} />
          </div>
          <div>
            <span>Inactive Students</span>
            <h2>{inactiveCount}</h2>
            <small>Not currently active</small>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="student-stat-icon purple">
            <GraduationCap size={22} />
          </div>
          <div>
            <span>Departments</span>
            <h2>
              {new Set(students.map((student) => student.department)).size}
            </h2>
            <small>Represented departments</small>
          </div>
        </div>
      </div>

      {/* Student table */}
      <section className="students-table-section">
        <div className="students-table-heading">
          <div>
            <h2>All Students</h2>
            <p>View and manage registered student records.</p>
          </div>

          <div className="students-table-actions">
            <div className="students-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="students-filter">
              <Filter size={17} />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="All">All Students</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="students-table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>DEPARTMENT</th>
                <th>YEAR</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-profile">
                        <div className="student-avatar">
                          {student.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="student-id-cell">{student.id}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>

                    <td>
                      <span
                        className={`student-status ${
                          student.status.toLowerCase()
                        }`}
                      >
                        <span className="status-dot"></span>
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <div className="student-actions">
                        <button
                          title="Edit student"
                          onClick={() => openEditModal(student)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete student"
                          className="delete-action"
                          onClick={() => deleteStudent(student.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="students-empty">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="students-table-footer">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </section>

      {/* Add/Edit Student Modal */}
      {modalOpen && (
        <div className="student-modal-overlay" onClick={closeModal}>
          <div
            className="student-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="student-modal-header">
              <div>
                <h2>
                  {editingStudent ? "Edit Student" : "Add New Student"}
                </h2>
                <p>
                  {editingStudent
                    ? "Update the student's information."
                    : "Enter the student's information below."}
                </p>
              </div>

              <button className="modal-close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="student-form-grid">
                <div className="student-form-group">
                  <label>Student ID</label>
                  <div className="student-input-wrapper">
                    <Hash size={17} />
                    <input
                      required
                      value={form.id}
                      onChange={(event) =>
                        setForm({ ...form, id: event.target.value })
                      }
                      disabled={Boolean(editingStudent)}
                    />
                  </div>
                </div>

                <div className="student-form-group">
                  <label>Full Name</label>
                  <div className="student-input-wrapper">
                    <Users size={17} />
                    <input
                      required
                      placeholder="Enter full name"
                      value={form.name}
                      onChange={(event) =>
                        setForm({ ...form, name: event.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="student-form-group">
                  <label>Email Address</label>
                  <div className="student-input-wrapper">
                    <Mail size={17} />
                    <input
                      required
                      type="email"
                      placeholder="student@example.com"
                      value={form.email}
                      onChange={(event) =>
                        setForm({ ...form, email: event.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="student-form-group">
                  <label>Department</label>
                  <div className="student-input-wrapper">
                    <Building2 size={17} />
                    <select
                      required
                      value={form.department}
                      onChange={(event) =>
                        setForm({ ...form, department: event.target.value })
                      }
                    >
                      <option value="">Select department</option>
                      <option value="Software Engineering">
                        Software Engineering
                      </option>
                      <option value="Computer Science">
                        Computer Science
                      </option>
                      <option value="Information Technology">
                        Information Technology
                      </option>
                      <option value="Electrical Engineering">
                        Electrical Engineering
                      </option>
                    </select>
                  </div>
                </div>

                <div className="student-form-group">
                  <label>Academic Year</label>
                  <div className="student-input-wrapper">
                    <CalendarDays size={17} />
                    <select
                      value={form.year}
                      onChange={(event) =>
                        setForm({ ...form, year: event.target.value })
                      }
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                      <option>5th Year</option>
                    </select>
                  </div>
                </div>

                <div className="student-form-group">
                  <label>Enrollment Status</label>
                  <select
                    className="student-standalone-select"
                    value={form.status}
                    onChange={(event) =>
                      setForm({ ...form, status: event.target.value })
                    }
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="student-modal-footer">
                <button
                  type="button"
                  className="student-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="add-student-btn">
                  {editingStudent ? "Save Changes" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
