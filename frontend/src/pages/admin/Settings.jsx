
import { useState } from "react";
import {
  Settings as SettingsIcon,
  School,
  ClipboardCheck,
  Bell,
  ShieldCheck,
  Save,
  RotateCcw,
} from "lucide-react";
import "../../styles/settings.css";

const defaultSettings = {
  schoolName: "Student Attendance Management System",
  schoolEmail: "admin@sams.edu",
  phone: "+251 900 000 000",
  address: "Adama, Ethiopia",
  academicYear: "2026/2027",
  semester: "Semester 1",
  minimumAttendance: 75,
  lateAfter: 15,
  correctionPeriod: 7,
  allowTeacherCorrection: true,
  studentNotifications: true,
  teacherNotifications: true,
  lowAttendanceAlerts: true,
  emailNotifications: false,
  maintenanceMode: false,
};

function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings(current => ({
      ...current,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = event => {
    event.preventDefault();
    localStorage.setItem("sams_settings", JSON.stringify(settings));
    setSaved(true);
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("sams_settings");
    setSaved(false);
  };

  const sections = [
    {
      id: "school",
      title: "School Information",
      description: "Basic details about your institution.",
      icon: School,
    },
    {
      id: "academic",
      title: "Academic Configuration",
      description: "Manage academic year and semester details.",
      icon: ClipboardCheck,
    },
    {
      id: "attendance",
      title: "Attendance Rules",
      description: "Configure attendance requirements and corrections.",
      icon: ShieldCheck,
    },
    {
      id: "notifications",
      title: "Notification Preferences",
      description: "Control system notification preferences.",
      icon: Bell,
    },
    {
      id: "system",
      title: "System Preferences",
      description: "Manage general system behavior.",
      icon: SettingsIcon,
    },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>System Settings</h1>
          <p>Configure your institution and SAMS preferences.</p>
        </div>

        <div className="settings-header-actions">
          <button
            type="button"
            className="settings-reset-btn"
            onClick={resetSettings}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="submit"
            form="sams-settings-form"
            className="settings-save-btn"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </div>

      {saved && (
        <div className="settings-success">
          <ShieldCheck size={18} />
          Settings saved successfully in this browser.
        </div>
      )}

      <div className="settings-layout">
        <aside className="settings-navigation">
          <h3>Settings Menu</h3>

          {sections.map(section => {
            const Icon = section.icon;

            return (
              <a href={`#${section.id}`} key={section.id}>
                <Icon size={17} />
                {section.title}
              </a>
            );
          })}
        </aside>

        <form
          id="sams-settings-form"
          className="settings-form"
          onSubmit={saveSettings}
        >
          <section className="settings-section" id="school">
            <div className="settings-section-heading">
              <div className="settings-section-icon blue">
                <School size={20} />
              </div>
              <div>
                <h2>School Information</h2>
                <p>Update your institution's details.</p>
              </div>
            </div>

            <div className="settings-fields">
              <div className="settings-field full">
                <label>Institution Name</label>
                <input
                  value={settings.schoolName}
                  onChange={event =>
                    updateSetting("schoolName", event.target.value)
                  }
                  required
                />
              </div>

              <div className="settings-field">
                <label>Institution Email</label>
                <input
                  type="email"
                  value={settings.schoolEmail}
                  onChange={event =>
                    updateSetting("schoolEmail", event.target.value)
                  }
                />
              </div>

              <div className="settings-field">
                <label>Phone Number</label>
                <input
                  value={settings.phone}
                  onChange={event =>
                    updateSetting("phone", event.target.value)
                  }
                />
              </div>

              <div className="settings-field full">
                <label>Address</label>
                <input
                  value={settings.address}
                  onChange={event =>
                    updateSetting("address", event.target.value)
                  }
                />
              </div>
            </div>
          </section>

          <section className="settings-section" id="academic">
            <div className="settings-section-heading">
              <div className="settings-section-icon purple">
                <ClipboardCheck size={20} />
              </div>
              <div>
                <h2>Academic Configuration</h2>
                <p>Set the current academic period.</p>
              </div>
            </div>

            <div className="settings-fields">
              <div className="settings-field">
                <label>Academic Year</label>
                <input
                  value={settings.academicYear}
                  onChange={event =>
                    updateSetting("academicYear", event.target.value)
                  }
                />
              </div>

              <div className="settings-field">
                <label>Current Semester</label>
                <select
                  value={settings.semester}
                  onChange={event =>
                    updateSetting("semester", event.target.value)
                  }
                >
                  <option>Semester 1</option>
                  <option>Semester 2</option>
                  <option>Summer</option>
                </select>
              </div>
            </div>
          </section>

          <section className="settings-section" id="attendance">
            <div className="settings-section-heading">
              <div className="settings-section-icon green">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h2>Attendance Rules</h2>
                <p>Define attendance requirements for students.</p>
              </div>
            </div>

            <div className="settings-fields">
              <div className="settings-field">
                <label>Minimum Attendance (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={settings.minimumAttendance}
                  onChange={event =>
                    updateSetting(
                      "minimumAttendance",
                      Math.max(0, Math.min(100, Number(event.target.value)))
                    )
                  }
                />
                <small>Students below this percentage are flagged.</small>
              </div>

              <div className="settings-field">
                <label>Mark as Late After (Minutes)</label>
                <input
                  type="number"
                  min="0"
                  value={settings.lateAfter}
                  onChange={event =>
                    updateSetting(
                      "lateAfter",
                      Math.max(0, Number(event.target.value))
                    )
                  }
                />
              </div>

              <div className="settings-field">
                <label>Correction Period (Days)</label>
                <input
                  type="number"
                  min="0"
                  value={settings.correctionPeriod}
                  onChange={event =>
                    updateSetting(
                      "correctionPeriod",
                      Math.max(0, Number(event.target.value))
                    )
                  }
                />
                <small>How long teachers can request attendance corrections.</small>
              </div>
            </div>

            <div className="settings-toggle-row">
              <div>
                <strong>Allow Teacher Attendance Corrections</strong>
                <p>Allow teachers to request corrections to submitted records.</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.allowTeacherCorrection}
                className={`settings-switch ${
                  settings.allowTeacherCorrection ? "on" : ""
                }`}
                onClick={() =>
                  updateSetting(
                    "allowTeacherCorrection",
                    !settings.allowTeacherCorrection
                  )
                }
              >
                <span />
              </button>
            </div>
          </section>

          <section className="settings-section" id="notifications">
            <div className="settings-section-heading">
              <div className="settings-section-icon orange">
                <Bell size={20} />
              </div>
              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which notifications are enabled.</p>
              </div>
            </div>

            {[
              {
                key: "studentNotifications",
                title: "Student Notifications",
                description: "Allow notifications to be prepared for students.",
              },
              {
                key: "teacherNotifications",
                title: "Teacher Notifications",
                description: "Allow notifications to be prepared for teachers.",
              },
              {
                key: "lowAttendanceAlerts",
                title: "Low Attendance Alerts",
                description: "Flag students below the attendance requirement.",
              },
              {
                key: "emailNotifications",
                title: "Email Notifications",
                description: "Enable email notification preference.",
              },
            ].map(item => (
              <div className="settings-toggle-row" key={item.key}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings[item.key]}
                  className={`settings-switch ${
                    settings[item.key] ? "on" : ""
                  }`}
                  onClick={() =>
                    updateSetting(item.key, !settings[item.key])
                  }
                >
                  <span />
                </button>
              </div>
            ))}
          </section>

          <section className="settings-section" id="system">
            <div className="settings-section-heading">
              <div className="settings-section-icon red">
                <SettingsIcon size={20} />
              </div>
              <div>
                <h2>System Preferences</h2>
                <p>Manage general system settings.</p>
              </div>
            </div>

            <div className="settings-toggle-row">
              <div>
                <strong>Maintenance Mode</strong>
                <p>
                  This is a configuration preference only; it does not block
                  user access in this frontend demo.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.maintenanceMode}
                className={`settings-switch ${
                  settings.maintenanceMode ? "on" : ""
                }`}
                onClick={() =>
                  updateSetting(
                    "maintenanceMode",
                    !settings.maintenanceMode
                  )
                }
              >
                <span />
              </button>
            </div>
          </section>

          <div className="settings-bottom-actions">
            <button type="button" onClick={resetSettings}>
              Reset Defaults
            </button>
            <button type="submit">
              <Save size={17} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Settings;
