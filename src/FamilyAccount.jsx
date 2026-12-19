
import React, { useState } from "react";
import "./FamilyAccount.css";

function FamilyAccount({ onBack }) {
  const [activeTab, setActiveTab] = useState("Family Members");

  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Rahul Patel",
      relation: "Father",
      age: "45",
      phone: "9876543210",
      permissions: ["Book Services", "View Activity"]
    },
    {
      id: 2,
      name: "Priya Patel",
      relation: "Mother",
      age: "42",
      phone: "9876543211",
      permissions: ["View Activity"]
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    relation: "",
    age: "",
    phone: ""
  });

  const [editingId, setEditingId] = useState(null);

  const [bookings, setBookings] = useState([]);

  const [bookingData, setBookingData] = useState({
    member: "",
    service: "",
    date: "",
    location: ""
  });

  const [activities, setActivities] = useState([
    {
      id: 1,
      member: "Rahul Patel",
      activity: "Family member added",
      date: new Date().toLocaleDateString()
    },
    {
      id: 2,
      member: "Priya Patel",
      activity: "Family member added",
      date: new Date().toLocaleDateString()
    }
  ]);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMemberSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setMembers(members.map((member) =>
        member.id === editingId
          ? { ...member, ...formData }
          : member
      ));

      addActivity(formData.name, "Family member details updated");
      setEditingId(null);
    } else {
      const newMember = {
        id: Date.now(),
        ...formData,
        permissions: []
      };

      setMembers([...members, newMember]);
      addActivity(formData.name, "Family member added");
    }

    setFormData({
      name: "",
      relation: "",
      age: "",
      phone: ""
    });
  };

  const handleEdit = (member) => {
    setFormData({
      name: member.name,
      relation: member.relation,
      age: member.age,
      phone: member.phone
    });

    setEditingId(member.id);
    setActiveTab("Add / Edit Member");
  };

  const addActivity = (member, activity) => {
    setActivities((prev) => [
      {
        id: Date.now(),
        member,
        activity,
        date: new Date().toLocaleDateString()
      },
      ...prev
    ]);
  };

  const handlePermission = (memberId, permission) => {
    setMembers((prev) =>
      prev.map((member) => {
        if (member.id !== memberId) return member;

        const hasPermission = member.permissions.includes(permission);

        const updatedPermissions = hasPermission
          ? member.permissions.filter((item) => item !== permission)
          : [...member.permissions, permission];

        return {
          ...member,
          permissions: updatedPermissions
        };
      })
    );

    const member = members.find((item) => item.id === memberId);

    if (member) {
      addActivity(
        member.name,
        permission + " permission updated"
      );
    }
  };

  const handleBookingChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: "Pending"
    };

    setBookings([newBooking, ...bookings]);

    addActivity(
      bookingData.member,
      bookingData.service + " service booked"
    );

    setBookingData({
      member: "",
      service: "",
      date: "",
      location: ""
    });

    e.target.reset();
  };

  return (
    <div className="family-page">

      <div className="family-header">
        <div>
          <h1>Family Account</h1>
          <p>Manage family members, permissions and services</p>
        </div>
      </div>

      <div className="family-stats">
        <div className="family-stat-card">
          <h3>{members.length}</h3>
          <p>Total Family Members</p>
        </div>

        <div className="family-stat-card">
          <h3>{bookings.length}</h3>
          <p>Total Bookings</p>
        </div>

        <div className="family-stat-card">
          <h3>{activities.length}</h3>
          <p>Family Activities</p>
        </div>
      </div>

      <div className="family-tabs">
        {[
          "Family Members",
          "Add / Edit Member",
          "Manage Permissions",
          "Book Services",
          "Family Activity"
        ].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Family Members" && (
        <div className="family-content">
          <div className="family-section-heading">
            <h2>Family Members</h2>
            <button
              onClick={() => {
                setFormData({
                  name: "",
                  relation: "",
                  age: "",
                  phone: ""
                });
                setEditingId(null);
                setActiveTab("Add / Edit Member");
              }}
            >
              + Add Member
            </button>
          </div>

          {members.length === 0 ? (
            <p className="family-empty">No family members added yet.</p>
          ) : (
            <div className="family-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Relation</th>
                    <th>Age</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {members.map((member, index) => (
                    <tr key={member.id}>
                      <td>{index + 1}</td>
                      <td>{member.name}</td>
                      <td>{member.relation}</td>
                      <td>{member.age}</td>
                      <td>{member.phone}</td>
                      <td>
                        <button
                          className="family-edit-btn"
                          onClick={() => handleEdit(member)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "Add / Edit Member" && (
        <div className="family-content">
          <h2>{editingId ? "Edit Family Member" : "Add Family Member"}</h2>

          <form className="family-form" onSubmit={handleMemberSubmit}>
            <div className="family-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="family-form-group">
              <label>Relationship</label>
              <select
                name="relation"
                value={formData.relation}
                onChange={handleFormChange}
                required
              >
                <option value="">Select Relationship</option>
                <option>Father</option>
                <option>Mother</option>
                <option>Husband</option>
                <option>Wife</option>
                <option>Son</option>
                <option>Daughter</option>
                <option>Brother</option>
                <option>Sister</option>
                <option>Other</option>
              </select>
            </div>

            <div className="family-form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Enter age"
                min="1"
                value={formData.age}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="family-form-group">
              <label>Contact Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter contact number"
                value={formData.phone}
                onChange={handleFormChange}
                required
              />
            </div>

            <button type="submit" className="family-submit-btn">
              {editingId ? "Update Member" : "Add Member"}
            </button>
          </form>
        </div>
      )}

      {activeTab === "Manage Permissions" && (
        <div className="family-content">
          <h2>Manage Family Permissions</h2>

          {members.length === 0 ? (
            <p className="family-empty">Add family members first.</p>
          ) : (
            <div className="family-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Member Name</th>
                    <th>Book Services</th>
                    <th>View Activity</th>
                    <th>Manage Account</th>
                  </tr>
                </thead>

                <tbody>
                  {members.map((member) => (
                    <tr key={member.id}>
                      <td>{member.name}</td>

                      {["Book Services", "View Activity", "Manage Account"].map(
                        (permission) => (
                          <td key={permission}>
                            <input
                              type="checkbox"
                              checked={member.permissions.includes(permission)}
                              onChange={() =>
                                handlePermission(member.id, permission)
                              }
                            />
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "Book Services" && (
        <div className="family-content">
          <h2>Book Services on Behalf of Members</h2>

          <form className="family-form" onSubmit={handleBookingSubmit}>
            <div className="family-form-group">
              <label>Select Family Member</label>
              <select
                name="member"
                value={bookingData.member}
                onChange={handleBookingChange}
                required
              >
                <option value="">Select Member</option>
                {members.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="family-form-group">
              <label>Select Service</label>
              <select
                name="service"
                value={bookingData.service}
                onChange={handleBookingChange}
                required
              >
                <option value="">Select Service</option>
                <option>Home Services</option>
                <option>Healthcare Services</option>
                <option>Repair Services</option>
                <option>Beauty Services</option>
                <option>Education Services</option>
                <option>Other Services</option>
              </select>
            </div>

            <div className="family-form-group">
              <label>Booking Date</label>
              <input
                type="date"
                name="date"
                value={bookingData.date}
                onChange={handleBookingChange}
                required
              />
            </div>

            <div className="family-form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter service location"
                value={bookingData.location}
                onChange={handleBookingChange}
                required
              />
            </div>

            <button type="submit" className="family-submit-btn">
              Book Service
            </button>
          </form>

          <h2 className="family-subheading">Booking History</h2>

          {bookings.length === 0 ? (
            <p className="family-empty">No bookings available.</p>
          ) : (
            <div className="family-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.member}</td>
                      <td>{booking.service}</td>
                      <td>{booking.date}</td>
                      <td>{booking.location}</td>
                      <td>{booking.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "Family Activity" && (
        <div className="family-content">
          <h2>Family Activity History</h2>

          {activities.length === 0 ? (
            <p className="family-empty">No family activity available.</p>
          ) : (
            <div className="family-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Family Member</th>
                    <th>Activity</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {activities.map((activity, index) => (
                    <tr key={activity.id}>
                      <td>{index + 1}</td>
                      <td>{activity.member}</td>
                      <td>{activity.activity}</td>
                      <td>{activity.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <button className="family-back-btn" onClick={onBack}>
        Back to Dashboard
      </button>

    </div>
  );
}

export default FamilyAccount;
