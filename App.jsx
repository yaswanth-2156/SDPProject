import React, { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginRoleSelect, setLoginRoleSelect] = useState("user");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const CREDENTIALS = {
    admin: { username: "admin123", password: "admin@123" },
    user: { username: "user123", password: "user@123" },
    professional: { username: "pro123", password: "pro@123" },
    support: { username: "support123", password: "support@123" },
  };

  const [role, setRole] = useState("user");
  const [search, setSearch] = useState("");
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Plumber",
      provider: "Kotte Jaikiran",
      rating: 4.8,
      price: 500,
      contact: { phone: "9876543210", email: "kotte.plumber@gmail.com" },
    },
    {
      id: 2,
      name: "Electrician",
      provider: "Rama Krishna",
      rating: 4.6,
      price: 700,
      contact: { phone: "9123456789", email: "krishna.electric@gmail.com" },
    },
    {
      id: 3,
      name: "Graphic Designer",
      provider: "Shiva",
      rating: 4.9,
      price: 1200,
      contact: { phone: "9988776655", email: "shiva.design@gmail.com" },
    },
  ]);

  const [feedbackList, setFeedbackList] = useState([]);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const [newService, setNewService] = useState({
    name: "",
    provider: "",
    rating: "",
    price: "",
    contactPhone: "",
    contactEmail: "",
  });

  const [ownerProfile] = useState({
    name: "Somisetty Venkata Siva Yaswanth",
    email: "somisettyyaswanth52@gmail.com",
    phone: "7661038807",
    bio: "Experienced service professional dedicated to customer satisfaction.",
  });

  const [paymentDetails, setPaymentDetails] = useState({
    nameOnCard: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [upiDetails, setUpiDetails] = useState({ upiId: "" });
  const [netBankingDetails, setNetBankingDetails] = useState({
    bankName: "",
    accountNumber: "",
    ifsc: "",
  });
  const [walletDetails, setWalletDetails] = useState({
    walletApp: "",
    walletNumber: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [addressDetails, setAddressDetails] = useState({
    street: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [appFeedback, setAppFeedback] = useState("");
  const [jobStatus, setJobStatus] = useState({});
  const [supportTickets, setSupportTickets] = useState([]);
  const [supportForm, setSupportForm] = useState({
    name: "",
    email: "",
    issueType: "General",
    message: "",
  });

  const filteredServices = services.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogin = (e) => {
    e.preventDefault();
    const cred = CREDENTIALS[loginRoleSelect];
    if (!cred) {
      setLoginError("Invalid role selected.");
      return;
    }
    if (loginUsername === cred.username && loginPassword === cred.password) {
      setIsLoggedIn(true);
      setLoginError("");
      setRole(loginRoleSelect);
    } else setLoginError("Invalid username or password.");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginUsername("");
    setLoginPassword("");
    setLoginError("");
    setRole("user");
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (
      !newService.name ||
      !newService.provider ||
      !newService.price ||
      !newService.contactPhone ||
      !newService.contactEmail
    ) {
      alert("Please fill in all required fields!");
      return;
    }
    const serviceToAdd = {
      id: Date.now(),
      name: newService.name,
      provider: newService.provider,
      rating: newService.rating ? parseFloat(newService.rating) : 5.0,
      price: parseFloat(newService.price),
      contact: {
        phone: newService.contactPhone,
        email: newService.contactEmail,
      },
    };
    setServices([...services, serviceToAdd]);
    setNewService({
      name: "",
      provider: "",
      rating: "",
      price: "",
      contactPhone: "",
      contactEmail: "",
    });
    alert("✅ Service added successfully!");
  };

  const handleBooking = (service) => {
    setBookings([service]);
    setShowCart(true);
    setJobStatus({ ...jobStatus, [service.id]: "booked" });
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (
      (paymentMethod === "card" &&
        (!paymentDetails.nameOnCard ||
          !paymentDetails.cardNumber ||
          !paymentDetails.expiry ||
          !paymentDetails.cvv)) ||
      (paymentMethod === "upi" && !upiDetails.upiId) ||
      (paymentMethod === "netbanking" &&
        (!netBankingDetails.bankName ||
          !netBankingDetails.accountNumber ||
          !netBankingDetails.ifsc)) ||
      (paymentMethod === "wallet" &&
        (!walletDetails.walletApp || !walletDetails.walletNumber)) ||
      !addressDetails.street ||
      !addressDetails.city ||
      !addressDetails.state ||
      !addressDetails.pincode
    ) {
      alert("⚠ Please fill all payment & address details!");
      return;
    }
    setPaymentSuccess(true);
  };

  const handleJobStatus = (serviceId, status) => {
    setJobStatus({ ...jobStatus, [serviceId]: status });
    alert(`Job status for service ID ${serviceId}: ${status.toUpperCase()}`);
  };

  const handleFeedbackSubmit = () => {
    if (!appFeedback) {
      alert("⚠ Please provide feedback before submitting!");
      return;
    }
    setFeedbackList([...feedbackList, appFeedback]);
    setAppFeedback("");
    setFeedbackSubmitted(true);
    setTimeout(() => setFeedbackSubmitted(false), 2500);
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportForm.name || !supportForm.email || !supportForm.message) {
      alert("⚠ Please fill all required support fields!");
      return;
    }
    const newTicket = {
      id: Date.now(),
      ...supportForm,
      status: "open",
      createdAt: new Date().toLocaleString(),
    };
    setSupportTickets([newTicket, ...supportTickets]);
    setSupportForm({ name: "", email: "", issueType: "General", message: "" });
    alert("✅ Support request submitted. Our team will contact you soon.");
  };

  const handleTicketStatusChange = (id, newStatus) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  // ---------- SCREENS ----------

  if (!isLoggedIn) {
    return (
      <div className="App login-page" style={{ padding: "40px 20px" }}>
        <div
          style={{
            maxWidth: 520,
            margin: "0 auto",
            background:
              "linear-gradient(135deg, rgba(48,63,83,0.95), rgba(45,11,89,0.95))",
            padding: 28,
            borderRadius: 14,
            color: "#fff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h1 style={{ margin: 0, fontSize: 28 }}>🔐 ProConnect Sign In</h1>
          <p style={{ opacity: 0.9, marginTop: 8 }}>
            Sign in with your account to continue to ProConnect.
          </p>

          <form
            onSubmit={handleLogin}
            style={{ marginTop: 12, display: "flex", flexDirection: "column" }}
          >
            <label style={{ textAlign: "left", marginBottom: 6 }}>Role</label>
            <select
              value={loginRoleSelect}
              onChange={(e) => setLoginRoleSelect(e.target.value)}
              style={{
                padding: 10,
                borderRadius: 8,
                border: "none",
                marginBottom: 10,
                fontWeight: 600,
              }}
            >
              <option value="admin">Admin</option>
              <option value="professional">Professional</option>
              <option value="user">User</option>
              <option value="support">Customer Support</option>
            </select>

            <input
              style={{
                padding: 10,
                borderRadius: 8,
                border: "none",
                marginBottom: 10,
              }}
              type="text"
              placeholder="Username"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              required
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 10,
                background: "white",
                borderRadius: 8,
                paddingRight: 8,
              }}
            >
              <input
                style={{
                  padding: 10,
                  borderRadius: 8,
                  border: "none",
                  outline: "none",
                  flex: 1,
                }}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: 20,
                }}
                title={showPassword ? "Hide password" : "Show password"}
              >
                👁️
              </button>
            </div>

            {loginError && (
              <div
                style={{
                  background: "rgba(255,0,0,0.08)",
                  color: "#ffdddd",
                  padding: 8,
                  borderRadius: 8,
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                {loginError}
              </div>
            )}

            <button
              type="submit"
              style={{
                padding: 10,
                borderRadius: 10,
                border: "none",
                background:
                  "linear-gradient(135deg, rgba(108,92,231,1), rgba(72,52,212,1))",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                marginBottom: 8,
              }}
            >
              Sign In
            </button>
          </form>

          <div
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 8,
              background: "rgba(255,255,255,0.04)",
            }}
          >
            <h4 style={{ margin: "6px 0 8px 0" }}>📘 Demo Credentials</h4>
            <p style={{ margin: "4px 0" }}>
              <b>Admin:</b> admin123 / admin@123
            </p>
            <p style={{ margin: "4px 0" }}>
              <b>Professional:</b> pro123 / pro@123
            </p>
            <p style={{ margin: "4px 0" }}>
              <b>User:</b> user123 / user@123
            </p>
            <p style={{ margin: "4px 0" }}>
              <b>Support:</b> support123 / support@123
            </p>
            <small style={{ opacity: 0.8 }}>
              You can change usernames & passwords in the CREDENTIALS object.
            </small>
          </div>
        </div>
      </div>
    );
  }

  if (paymentSuccess && feedbackSubmitted) {
    return (
      <div className="App success-page">
        <h1 style={{ fontSize: "80px", color: "green" }}>✅</h1>
        <h2>Feedback Submitted Successfully!</h2>
        <p>Thank you for your valuable feedback.</p>
        <button
          onClick={() => {
            setPaymentSuccess(false);
            setShowCart(false);
            setRole("user");
          }}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🔙 Go Back to App
        </button>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="App success-page">
        <h1 style={{ fontSize: "80px", color: "green" }}>✅</h1>
        <h2>Payment Successful!</h2>
        <p>Your order has been booked successfully.</p>
        <div className="feedback-section">
          <h3>📝 Please share your feedback about the app</h3>
          <textarea
            placeholder="Write your feedback here..."
            value={appFeedback}
            onChange={(e) => setAppFeedback(e.target.value)}
            style={{
              width: "80%",
              height: "100px",
              marginTop: "10px",
              borderRadius: "10px",
              padding: "10px",
            }}
          />
          <br />
          <button
            onClick={handleFeedbackSubmit}
            style={{
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Submit Feedback
          </button>
        </div>
      </div>
    );
  }

  if (showCart) {
    return (
      <div className="App cart-page">
        <button
          onClick={handleLogout}
          style={{
            float: "right",
            margin: "20px",
            padding: "8px 16px",
            borderRadius: 8,
            border: "none",
            background: "#dc3545",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          🚪 Logout
        </button>

        <h2>🛒 Your Cart</h2>
        {bookings.map((item) => (
          <div key={item.id} className="cart-item">
            <h3>{item.name}</h3>
            <p>Provider: {item.provider}</p>
            <p>Contact: {item.contact.phone}</p>
            <p>Email: {item.contact.email}</p>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}

        <div className="payment-section">
          <h3>💳 Choose Payment Method</h3>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="card">Credit/Debit Card</option>
            <option value="upi">UPI</option>
            <option value="netbanking">Net Banking</option>
            <option value="wallet">Wallet</option>
          </select>

          <form onSubmit={handlePaymentSubmit}>
            {paymentMethod === "card" && (
              <>
                <input
                  type="text"
                  placeholder="Name on Card"
                  value={paymentDetails.nameOnCard}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      nameOnCard: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="Card Number"
                  value={paymentDetails.cardNumber}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      cardNumber: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={paymentDetails.expiry}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      expiry: e.target.value,
                    })
                  }
                />
                <input
                  type="password"
                  placeholder="CVV"
                  value={paymentDetails.cvv}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      cvv: e.target.value,
                    })
                  }
                />
              </>
            )}

            {paymentMethod === "upi" && (
              <input
                type="text"
                placeholder="Enter UPI ID"
                value={upiDetails.upiId}
                onChange={(e) =>
                  setUpiDetails({ ...upiDetails, upiId: e.target.value })
                }
              />
            )}

            {paymentMethod === "netbanking" && (
              <>
                <input
                  type="text"
                  placeholder="Bank Name"
                  value={netBankingDetails.bankName}
                  onChange={(e) =>
                    setNetBankingDetails({
                      ...netBankingDetails,
                      bankName: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="Account Number"
                  value={netBankingDetails.accountNumber}
                  onChange={(e) =>
                    setNetBankingDetails({
                      ...netBankingDetails,
                      accountNumber: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="IFSC Code"
                  value={netBankingDetails.ifsc}
                  onChange={(e) =>
                    setNetBankingDetails({
                      ...netBankingDetails,
                      ifsc: e.target.value,
                    })
                  }
                />
              </>
            )}

            {paymentMethod === "wallet" && (
              <>
                <select
                  value={walletDetails.walletApp}
                  onChange={(e) =>
                    setWalletDetails({
                      ...walletDetails,
                      walletApp: e.target.value,
                    })
                  }
                >
                  <option value="">Select Wallet App</option>
                  <option value="Paytm">Paytm</option>
                  <option value="PhonePe">PhonePe</option>
                  <option value="GooglePay">Google Pay</option>
                  <option value="AmazonPay">Amazon Pay</option>
                </select>
                <input
                  type="text"
                  placeholder="Wallet Mobile Number"
                  value={walletDetails.walletNumber}
                  onChange={(e) =>
                    setWalletDetails({
                      ...walletDetails,
                      walletNumber: e.target.value,
                    })
                  }
                />
              </>
            )}

            <h4>📦 Delivery Address</h4>
            <input
              type="text"
              placeholder="Street"
              value={addressDetails.street}
              onChange={(e) =>
                setAddressDetails({ ...addressDetails, street: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="City"
              value={addressDetails.city}
              onChange={(e) =>
                setAddressDetails({ ...addressDetails, city: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="State"
              value={addressDetails.state}
              onChange={(e) =>
                setAddressDetails({ ...addressDetails, state: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Pincode"
              value={addressDetails.pincode}
              onChange={(e) =>
                setAddressDetails({
                  ...addressDetails,
                  pincode: e.target.value,
                })
              }
            />

            <button type="submit">💰 Confirm & Pay</button>
          </form>
        </div>
      </div>
    );
  }

  // MAIN UI
  return (
    <div className="App">
      <header className="header">
        <h1>🌐 ProConnect Platform</h1>
        <p>Find and hire the right professional for your needs</p>
      </header>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        <div className="role-select" style={{ marginTop: 12 }}>
          <label style={{ marginRight: 8 }}>Select Role: </label>
          <select
            onChange={(e) => setRole(e.target.value)}
            value={role}
            style={{ padding: 8, borderRadius: 8 }}
          >
            <option value="admin">Admin</option>
            <option value="professional">Professional</option>
            <option value="user">User</option>
            <option value="support">Customer Support</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              padding: "8px 15px",
              marginTop: "10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {role === "admin" && (
        <div className="admin-section">
          <h2>👑 Admin Dashboard</h2>

          <div className="card">
            <h3>➕ Add New Service</h3>
            <form onSubmit={handleAddService} className="add-service-form">
              <input
                type="text"
                placeholder="Service Name (e.g., Plumber)"
                value={newService.name}
                onChange={(e) =>
                  setNewService({ ...newService, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Provider Name"
                value={newService.provider}
                onChange={(e) =>
                  setNewService({ ...newService, provider: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Price (e.g., 500)"
                value={newService.price}
                onChange={(e) =>
                  setNewService({ ...newService, price: e.target.value })
                }
                min="0"
                step="0.01"
                required
              />
              <input
                type="text"
                placeholder="Rating (Optional, e.g., 4.5)"
                value={newService.rating}
                onChange={(e) =>
                  setNewService({ ...newService, rating: e.target.value })
                }
              />
              <input
                type="tel"
                placeholder="Contact Phone"
                value={newService.contactPhone}
                onChange={(e) =>
                  setNewService({
                    ...newService,
                    contactPhone: e.target.value,
                  })
                }
                required
              />
              <input
                type="email"
                placeholder="Contact Email"
                value={newService.contactEmail}
                onChange={(e) =>
                  setNewService({
                    ...newService,
                    contactEmail: e.target.value,
                  })
                }
                required
              />
              <button type="submit">Submit Service</button>
            </form>
          </div>

          <div className="card">
            <h3>📋 Current Services</h3>
            {services.length === 0 ? (
              <p>No services added yet.</p>
            ) : (
              <ul>
                {services.map((s) => (
                  <li key={s.id} className="admin-service-item">
                    ID: {s.id} | {s.name} | Provider: {s.provider} | Price: ₹
                    {s.price} | Rating: ⭐ {s.rating}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {role === "professional" && (
        <div className="professional-section card">
          <h2>🔧 Professional Dashboard</h2>
          <h3>👤 My Profile</h3>
          <p>
            Name: <b>{ownerProfile.name}</b>
          </p>
          <p>Email: {ownerProfile.email}</p>
          <p>
            Bio: <em>{ownerProfile.bio}</em>
          </p>

          <h3>💼 Assigned Jobs</h3>
          {bookings.length === 0 ? (
            <p>No jobs currently assigned (bookings list is empty).</p>
          ) : (
            <ul>
              {bookings.map((job) => (
                <li key={job.id} className="job-item">
                  Job: {job.name} (ID: {job.id})
                  <br />
                  Status:{" "}
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        jobStatus[job.id] === "completed" ? "green" : "orange",
                    }}
                  >
                    {jobStatus[job.id] || "Booked"}
                  </span>
                  <br />
                  <div className="status-controls">
                    <button
                      onClick={() => handleJobStatus(job.id, "in_progress")}
                      disabled={jobStatus[job.id] === "completed"}
                    >
                      Start Job
                    </button>
                    <button
                      onClick={() => handleJobStatus(job.id, "completed")}
                      style={{ backgroundColor: "#28a745" }}
                      disabled={jobStatus[job.id] === "completed"}
                    >
                      Complete Job
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {role === "support" && (
        <div className="support-section card">
          <h2>📞 Customer Support Dashboard</h2>
          <p>
            Logged in as: <b>Customer Support</b>
          </p>

          {supportTickets.length === 0 ? (
            <p>No support tickets yet. Users can submit issues from the User panel.</p>
          ) : (
            <ul>
              {supportTickets.map((ticket) => (
                <li key={ticket.id} className="support-ticket-item">
                  <b>Ticket ID:</b> {ticket.id}
                  <br />
                  <b>Name:</b> {ticket.name}
                  <br />
                  <b>Email:</b> {ticket.email}
                  <br />
                  <b>Issue Type:</b> {ticket.issueType}
                  <br />
                  <b>Message:</b> {ticket.message}
                  <br />
                  <b>Created At:</b> {ticket.createdAt}
                  <br />
                  <b>Status:</b>{" "}
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        ticket.status === "closed"
                          ? "lightgreen"
                          : ticket.status === "in_progress"
                          ? "orange"
                          : "red",
                    }}
                  >
                    {ticket.status.toUpperCase()}
                  </span>
                  <br />
                  <div className="status-controls" style={{ marginTop: 8 }}>
                    <label>Update Status: </label>
                    <select
                      value={ticket.status}
                      onChange={(e) =>
                        handleTicketStatusChange(ticket.id, e.target.value)
                      }
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {role === "user" && (
        <div className="card">
          <h2>🔍 Find Professionals</h2>
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul>
            {filteredServices.map((s) => (
              <li key={s.id}>
                <b>{s.name}</b> by {s.provider} ⭐ {s.rating}
                <br />
                💰 Price: ₹{s.price}
                <br />
                <button onClick={() => handleBooking(s)}>🤝 Hire</button>
              </li>
            ))}
          </ul>

          <hr />

          <div className="feedback-section" style={{ marginTop: 12 }}>
            <h3>📝 Share Feedback</h3>
            <textarea
              placeholder="Write feedback..."
              value={appFeedback}
              onChange={(e) => setAppFeedback(e.target.value)}
              style={{ width: "90%", height: 80, padding: 8, borderRadius: 8 }}
            />
            <br />
            <button
              onClick={handleFeedbackSubmit}
              style={{
                marginTop: 8,
                background: "#6c5ce7",
                color: "#fff",
                padding: "8px 12px",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Submit Feedback
            </button>
          </div>

          <hr style={{ marginTop: 20, marginBottom: 20 }} />

          <div className="support-section" style={{ marginTop: 12 }}>
            <h3>📩 Need Help? Contact Customer Support</h3>
            <form onSubmit={handleSupportSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={supportForm.name}
                onChange={(e) =>
                  setSupportForm({ ...supportForm, name: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Your Email"
                value={supportForm.email}
                onChange={(e) =>
                  setSupportForm({ ...supportForm, email: e.target.value })
                }
              />
              <select
                value={supportForm.issueType}
                onChange={(e) =>
                  setSupportForm({
                    ...supportForm,
                    issueType: e.target.value,
                  })
                }
              >
                <option value="General">General Query</option>
                <option value="Payment">Payment Issue</option>
                <option value="Booking">Booking Issue</option>
                <option value="Technical">Technical Problem</option>
              </select>
              <textarea
                placeholder="Describe your issue..."
                value={supportForm.message}
                onChange={(e) =>
                  setSupportForm({ ...supportForm, message: e.target.value })
                }
                style={{
                  width: "90%",
                  height: 80,
                  padding: 8,
                  borderRadius: 8,
                  marginTop: 8,
                }}
              />
              <br />
              <button
                type="submit"
                style={{
                  marginTop: 8,
                  background: "#17a2b8",
                  color: "#fff",
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                }}
              >
                Submit Support Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
