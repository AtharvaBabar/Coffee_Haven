import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  Pencil,
  LockKeyhole,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function ProfilePage() {
  const { token, login, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Profile editing state.
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Password changing state.
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Fetch the logged-in customer's profile.
  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load profile.");
        }

        setProfile(result.data);
        setName(result.data.name);
        setEmail(result.data.email);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  // Save updated name and email.
  const handleProfileUpdate = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setIsSaving(true);

    try {
      const response = await fetch(`${API_BASE_URL}/users/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update profile.");
      }

      setProfile(result.data);
      setName(result.data.name);
      setEmail(result.data.email);

      // Update customer information stored in AuthContext.
      login(result.data, token);

      setIsEditing(false);
      setSuccess(result.message);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Change the customer's password.
  const handlePasswordChange = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await fetch(`${API_BASE_URL}/users/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to change password.");
      }

      // Clear password fields and invalidate the frontend session.
      setCurrentPassword("");
      setNewPassword("");

      // The backend invalidates existing tokens after a password change.
      logout();

      // Require the customer to log in again with the new password.
      navigate("/login", { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setIsChangingPassword(false);
    }
  };

  if (!token) {
    return (
      <main className="profile-page">
        <div className="profile-container">
          <h1>Please log in</h1>
          <p>You need to log in to view your profile.</p>
          <Link to="/login">Login to your account</Link>
        </div>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="profile-page">
        <div className="profile-container">
          <p>Loading your profile...</p>
        </div>
      </main>
    );
  }

  if (error && !profile) {
    return (
      <main className="profile-page">
        <div className="profile-container">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  if (!profile) return null;

  return (
    <main className="profile-page">
      <div className="profile-container">
        <div className="profile-heading">
          <UserRound size={30} />
          <div>
            <h1>My Profile</h1>
            <p>Manage your Coffee Haven account.</p>
          </div>
        </div>

        {error && <p className="profile-error">{error}</p>}
        {success && <p className="profile-success">{success}</p>}

        {/* Customer account information */}
        <div className="profile-card">
          <div className="profile-avatar">
            {profile.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{profile.name}</h2>
          <p className="profile-role">Coffee Haven Customer</p>

          {!isEditing ? (
            <>
              <div className="profile-details">
                <div className="profile-detail">
                  <Mail size={20} />
                  <div>
                    <span>Email Address</span>
                    <p>{profile.email}</p>
                  </div>
                </div>

                <div className="profile-detail">
                  <ShieldCheck size={20} />
                  <div>
                    <span>Account Type</span>
                    <p>{profile.role}</p>
                  </div>
                </div>

                <div className="profile-detail">
                  <CalendarDays size={20} />
                  <div>
                    <span>Member Since</span>
                    <p>
                      {new Date(profile.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <button
                className="profile-edit-btn"
                onClick={() => {
                  setName(profile.name);
                  setEmail(profile.email);
                  setIsEditing(true);
                  setError("");
                  setSuccess("");
                }}
              >
                <Pencil size={17} />
                Edit Profile
              </button>
            </>
          ) : (
            <form className="profile-form" onSubmit={handleProfileUpdate}>
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="profile-cancel-btn"
                onClick={() => {
                  setName(profile.name);
                  setEmail(profile.email);
                  setIsEditing(false);
                  setError("");
                }}
              >
                Cancel
              </button>
            </form>
          )}

          <Link to="/my-orders" className="profile-orders-link">
            View My Orders
          </Link>
        </div>

        {/* Password management */}
        <div className="profile-password-card">
          <div className="profile-password-heading">
            <LockKeyhole size={22} />
            <div>
              <h2>Change Password</h2>
              <p>Keep your account secure with a strong password.</p>
            </div>
          </div>

          <form className="profile-form" onSubmit={handlePasswordChange}>
            <label htmlFor="current-password">Current Password</label>
            <input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
              autoComplete="current-password"
            />

            <label htmlFor="new-password">New Password</label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />

            <button type="submit" disabled={isChangingPassword}>
              {isChangingPassword ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
