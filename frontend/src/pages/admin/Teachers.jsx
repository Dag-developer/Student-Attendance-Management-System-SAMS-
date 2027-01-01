
import { useMemo, useState } from "react";
import {
  Search, Plus, Users, UserCheck, UserX, GraduationCap,
  Pencil, Trash2, X, Mail, Hash, Building2
} from "lucide-react";
import "../../styles/teachers.css";

const initialTeachers = [
  { id: 1, teacherId: "TCH-001", name: "Abebe Tadesse", email: "abebe@example.com", department: "Software Engineering", courses: 3, status: "Active" },
  { id: 2, teacherId: "TCH-002", name: "Sara Mohammed", email: "sara@example.com", department: "Computer Science", courses: 2, status: "Active" },
  { id: 3, teacherId: "TCH-003", name: "Dawit Bekele", email: "dawit@example.com", department: "Information Technology", courses: 4, status: "Inactive" },
  { id: 4, teacherId: "TCH-004", name: "Meron Alemu", email: "meron@example.com", department: "Software Engineering", courses: 2, status: "Active" },
  { id: 5, teacherId: "TCH-005", name: "Yohannes Girma", email: "yohannes@example.com", department: "Computer Science", courses: 3, status: "Active" },
  { id: 6, teacherId: "TCH-006", name: "Hana Tesfaye", email: "hana@example.com", department: "Information Technology", courses: 1, status: "Inactive" },
];

const emptyForm = {
  teacherId: "",
  name: "",
  email: "",
  department: "Software Engineering",
  courses: 0,
  status: "Active",
};

function Teachers() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const departments = [...new Set(teachers.map(t => t.department))];

  const activeCount = teachers.filter(t => t.status === "Active").length;
  const inactiveCount = teachers.length - activeCount;

  const filteredTeachers = useMemo(() => {
    return teachers.filter(teacher => {
      const term = search.toLowerCase();

      const matchesSearch =
        teacher.name.toLowerCase().includes(term) ||
        teacher.email.toLowerCase().includes(term) ||
        teacher.teacherId.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || teacher.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" || teacher.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [teachers, search, statusFilter, departmentFilter]);

  const openAddModal = () => {
    setEditingTeacher(null);
    setForm({
      ...emptyForm,
      teacherId: `TCH-${String(Date.now()).slice(-5)}`,
    });
    setModalOpen(true);
  };

  const openEditModal = teacher => {
    setEditingTeacher(teacher);
    setForm({
      teacherId: teacher.teacherId,
      name: teacher.name,
      email: teacher.email,
      department: teacher.department,
      courses: teacher.courses,
      status: teacher.status,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingTeacher(null);
    setForm(emptyForm);
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (editingTeacher) {
      setTeachers(prev =>
        prev.map(t =>
          t.id === editingTeacher.id ? { ...t, ...form, courses: Number(form.courses) } : t
        )
      );
    } else {
      setTeachers(prev => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          courses: Number(form.courses),
        },
      ]);
    }

    closeModal();
  };

  const deleteTeacher = id => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(prev => prev.filter(t => t.id !== id));
    }
  };

  const statCards = [
    { label: "Total Teachers", value: teachers.length, icon: Users, color: "blue" },
    { label: "Active Teachers", value: activeCount, icon: UserCheck, color: "green" },
    { label: "Inactive Teachers", value: inactiveCount, icon: UserX, color: "red" },
    { label: "Departments", value: departments.length, icon: Building2, color: "purple" },
  ];

  return (
    <div className="teachers-page">
      <div className="teachers-header">
        <div>
          <h1>Teachers Management</h1>
          <p>Manage teachers, departments, and course assignments.</p>
        </div>

        <button className="teacher-add-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Teacher
        </button>
      </div>

      <div className="teachers-stats">
        {statCards.map(card => {
          const Icon = card.icon;

          return (
            <div className="teacher-stat-card" key={card.label}>
              <div className={`teacher-stat-icon ${card.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <p>{card.label}</p>
                <h2>{card.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="teachers-panel">
        <div className="teachers-panel-header">
          <div>
            <h2>Teacher Directory</h2>
            <p>View and manage all registered teachers.</p>
          </div>
        </div>

        <div className="teachers-filters">
          <div className="teacher-search">
            <Search size={18} />
            <input
              placeholder="Search teacher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={e => setDepartmentFilter(e.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map(department => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="teachers-table-wrapper">
          <table className="teachers-table">
            <thead>
              <tr>
                <th>TEACHER</th>
                <th>TEACHER ID</th>
                <th>DEPARTMENT</th>
                <th>COURSES</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeachers.map(teacher => (
                <tr key={teacher.id}>
                  <td>
                    <div className="teacher-person">
                      <div className="teacher-avatar">
                        {teacher.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{teacher.name}</strong>
                        <span>{teacher.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{teacher.teacherId}</td>
                  <td>{teacher.department}</td>
                  <td>{teacher.courses}</td>

                  <td>
                    <span className={`teacher-status ${teacher.status.toLowerCase()}`}>
                      {teacher.status}
                    </span>
                  </td>

                  <td>
                    <div className="teacher-actions">
                      <button
                        title="Edit teacher"
                        onClick={() => openEditModal(teacher)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        title="Delete teacher"
                        className="delete"
                        onClick={() => deleteTeacher(teacher.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredTeachers.length === 0 && (
                <tr>
                  <td colSpan="6" className="teacher-empty">
                    No teachers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="teachers-footer">
          Showing {filteredTeachers.length} of {teachers.length} teachers
        </div>
      </div>

      {modalOpen && (
        <div className="teacher-modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) closeModal();
        }}>
          <div className="teacher-modal">
            <div className="teacher-modal-header">
              <div>
                <h2>{editingTeacher ? "Edit Teacher" : "Add New Teacher"}</h2>
                <p>Enter the teacher information below.</p>
              </div>
              <button onClick={closeModal} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="teacher-form-group">
                <label>Teacher ID</label>
                <div className="teacher-input-icon">
                  <Hash size={17} />
                  <input
                    value={form.teacherId}
                    readOnly
                    required
                  />
                </div>
              </div>

              <div className="teacher-form-group">
                <label>Full Name</label>
                <input
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="teacher-form-group">
                <label>Email Address</label>
                <div className="teacher-input-icon">
                  <Mail size={17} />
                  <input
                    type="email"
                    placeholder="teacher@example.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="teacher-form-group">
                <label>Department</label>
                <select
                  value={form.department}
                  onChange={e => setForm({ ...form, department: e.target.value })}
                >
                  <option>Software Engineering</option>
                  <option>Computer Science</option>
                  <option>Information Technology</option>
                  <option>Electrical Engineering</option>
                </select>
              </div>

              <div className="teacher-form-row">
                <div className="teacher-form-group">
                  <label>Assigned Courses</label>
                  <input
                    type="number"
                    min="0"
                    value={form.courses}
                    onChange={e => setForm({ ...form, courses: e.target.value })}
                  />
                </div>

                <div className="teacher-form-group">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="teacher-modal-actions">
                <button type="button" className="teacher-cancel" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="teacher-save">
                  {editingTeacher ? "Save Changes" : "Add Teacher"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Teachers;
