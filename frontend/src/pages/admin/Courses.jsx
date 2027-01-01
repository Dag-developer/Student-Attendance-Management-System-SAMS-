
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  BookOpen,
  Users,
  UserCheck,
  Pencil,
  Trash2,
  X,
  Hash,
  Building2,
  CalendarDays,
} from "lucide-react";
import "../../styles/courses.css";

const initialCourses = [
  {
    id: 1,
    code: "SE301",
    name: "Software Engineering",
    department: "Software Engineering",
    teacher: "Abebe Tadesse",
    semester: "Semester 1",
    students: 45,
    status: "Active",
  },
  {
    id: 2,
    code: "CS201",
    name: "Data Structures and Algorithms",
    department: "Computer Science",
    teacher: "Sara Mohammed",
    semester: "Semester 1",
    students: 52,
    status: "Active",
  },
  {
    id: 3,
    code: "IT302",
    name: "Database Management Systems",
    department: "Information Technology",
    teacher: "Dawit Bekele",
    semester: "Semester 2",
    students: 38,
    status: "Active",
  },
  {
    id: 4,
    code: "SE204",
    name: "Web Application Development",
    department: "Software Engineering",
    teacher: "Meron Alemu",
    semester: "Semester 2",
    students: 41,
    status: "Active",
  },
  {
    id: 5,
    code: "CS305",
    name: "Artificial Intelligence",
    department: "Computer Science",
    teacher: "Yohannes Girma",
    semester: "Semester 1",
    students: 35,
    status: "Inactive",
  },
  {
    id: 6,
    code: "IT202",
    name: "Computer Networks",
    department: "Information Technology",
    teacher: "Hana Tesfaye",
    semester: "Semester 2",
    students: 47,
    status: "Active",
  },
];

const initialTeachers = [
  "Abebe Tadesse",
  "Sara Mohammed",
  "Dawit Bekele",
  "Meron Alemu",
  "Yohannes Girma",
  "Hana Tesfaye",
];

const emptyForm = {
  code: "",
  name: "",
  department: "Software Engineering",
  teacher: "",
  semester: "Semester 1",
  students: 0,
  status: "Active",
};

function Courses() {
  const [courses, setCourses] = useState(initialCourses);
  const [teachers] = useState(initialTeachers);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const departments = [
    ...new Set(courses.map(course => course.department)),
  ];

  const activeCount = courses.filter(
    course => course.status === "Active"
  ).length;

  const assignedTeachers = new Set(
    courses.map(course => course.teacher).filter(Boolean)
  ).size;

  const filteredCourses = useMemo(() => {
    const term = search.toLowerCase();

    return courses.filter(course => {
      const matchesSearch =
        course.name.toLowerCase().includes(term) ||
        course.code.toLowerCase().includes(term) ||
        course.teacher.toLowerCase().includes(term);

      const matchesDepartment =
        departmentFilter === "All" ||
        course.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        course.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [courses, search, departmentFilter, statusFilter]);

  const totalStudents = courses.reduce(
    (total, course) => total + Number(course.students),
    0
  );

  const openAddModal = () => {
    setEditingCourse(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = course => {
    setEditingCourse(course);
    setForm({
      code: course.code,
      name: course.name,
      department: course.department,
      teacher: course.teacher,
      semester: course.semester,
      students: course.students,
      status: course.status,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingCourse(null);
    setForm(emptyForm);
  };

  const handleSubmit = event => {
    event.preventDefault();

    if (editingCourse) {
      setCourses(prev =>
        prev.map(course =>
          course.id === editingCourse.id
            ? { ...course, ...form, students: Number(form.students) }
            : course
        )
      );
    } else {
      const newCourse = {
        id: Date.now(),
        ...form,
        students: Number(form.students),
      };

      setCourses(prev => [...prev, newCourse]);
    }

    closeModal();
  };

  const deleteCourse = id => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(prev => prev.filter(course => course.id !== id));
    }
  };

  const statCards = [
    {
      title: "Total Courses",
      value: courses.length,
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Active Courses",
      value: activeCount,
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Assigned Teachers",
      value: assignedTeachers,
      icon: Users,
      color: "purple",
    },
    {
      title: "Enrolled Students",
      value: totalStudents,
      icon: GraduationIcon,
      color: "orange",
    },
  ];

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div>
          <h1>Courses Management</h1>
          <p>Manage academic courses, teachers, and enrollment.</p>
        </div>

        <button className="course-add-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Course
        </button>
      </div>

      <div className="courses-stats">
        {statCards.map(card => {
          const Icon = card.icon;

          return (
            <div className="course-stat-card" key={card.title}>
              <div className={`course-stat-icon ${card.color}`}>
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

      <div className="courses-panel">
        <div className="courses-panel-header">
          <div>
            <h2>Course Directory</h2>
            <p>View and manage all academic courses.</p>
          </div>
        </div>

        <div className="courses-filters">
          <div className="course-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search course, code, or teacher..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={event => setDepartmentFilter(event.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map(department => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="courses-table-wrapper">
          <table className="courses-table">
            <thead>
              <tr>
                <th>COURSE</th>
                <th>COURSE CODE</th>
                <th>DEPARTMENT</th>
                <th>TEACHER</th>
                <th>SEMESTER</th>
                <th>STUDENTS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCourses.map(course => (
                <tr key={course.id}>
                  <td>
                    <div className="course-name">
                      <div className="course-book-icon">
                        <BookOpen size={18} />
                      </div>
                      <strong>{course.name}</strong>
                    </div>
                  </td>

                  <td>{course.code}</td>
                  <td>{course.department}</td>
                  <td>{course.teacher || "Not assigned"}</td>
                  <td>{course.semester}</td>
                  <td>{course.students}</td>

                  <td>
                    <span
                      className={`course-status ${course.status.toLowerCase()}`}
                    >
                      {course.status}
                    </span>
                  </td>

                  <td>
                    <div className="course-actions">
                      <button
                        title="Edit course"
                        onClick={() => openEditModal(course)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete course"
                        className="delete"
                        onClick={() => deleteCourse(course.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="8" className="course-empty">
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="courses-footer">
          Showing {filteredCourses.length} of {courses.length} courses
        </div>
      </div>

      {modalOpen && (
        <div
          className="course-modal-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="course-modal">
            <div className="course-modal-header">
              <div>
                <h2>{editingCourse ? "Edit Course" : "Add New Course"}</h2>
                <p>Enter the academic course information.</p>
              </div>

              <button onClick={closeModal} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="course-form-group">
                <label>Course Name</label>
                <input
                  type="text"
                  placeholder="Enter course name"
                  value={form.name}
                  onChange={event =>
                    setForm({ ...form, name: event.target.value })
                  }
                  required
                />
              </div>

              <div className="course-form-group">
                <label>Course Code</label>
                <div className="course-input-icon">
                  <Hash size={17} />
                  <input
                    type="text"
                    placeholder="Example: SE301"
                    value={form.code}
                    onChange={event =>
                      setForm({ ...form, code: event.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="course-form-group">
                <label>Department</label>
                <select
                  value={form.department}
                  onChange={event =>
                    setForm({ ...form, department: event.target.value })
                  }
                >
                  <option>Software Engineering</option>
                  <option>Computer Science</option>
                  <option>Information Technology</option>
                  <option>Electrical Engineering</option>
                </select>
              </div>

              <div className="course-form-group">
                <label>Assign Teacher</label>
                <select
                  value={form.teacher}
                  onChange={event =>
                    setForm({ ...form, teacher: event.target.value })
                  }
                >
                  <option value="">Select a teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher} value={teacher}>
                      {teacher}
                    </option>
                  ))}
                </select>
              </div>

              <div className="course-form-row">
                <div className="course-form-group">
                  <label>Semester</label>
                  <select
                    value={form.semester}
                    onChange={event =>
                      setForm({ ...form, semester: event.target.value })
                    }
                  >
                    <option>Semester 1</option>
                    <option>Semester 2</option>
                  </select>
                </div>

                <div className="course-form-group">
                  <label>Students</label>
                  <input
                    type="number"
                    min="0"
                    value={form.students}
                    onChange={event =>
                      setForm({ ...form, students: event.target.value })
                    }
                  />
                </div>
              </div>

              <div className="course-form-group">
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={event =>
                    setForm({ ...form, status: event.target.value })
                  }
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="course-modal-actions">
                <button
                  type="button"
                  className="course-cancel"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="course-save">
                  {editingCourse ? "Save Changes" : "Add Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function GraduationIcon(props) {
  return <BookOpen {...props} />;
}

export default Courses;
