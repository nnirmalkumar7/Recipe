import { useState } from "react";

export const UserManagement = () => {
  const [users] = useState([
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      role: "creator",
      isActive: true,
    },
    {
      id: "2",
      name: "Mike Chen",
      email: "mike@example.com",
      role: "creator",
      isActive: true,
    },
    {
      id: "3",
      name: "Emma Wilson",
      email: "emma@example.com",
      role: "customer",
      isActive: true,
    },
  ]);

  return (
    <div className="user-management">
      <h1>User Management</h1>
      <p>Manage registered users and their permissions</p>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.isActive ? "Active" : "Inactive"}</td>
                <td>
                  <button className="edit-btn">Edit</button>
                  <button className="suspend-btn">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
